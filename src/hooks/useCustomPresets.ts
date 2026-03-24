import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { HapticPreset } from "@/lib/haptics";

export interface CustomCategoryData {
  id: string;
  slug: string;
  source_slug?: string | null;
  label: string;
  description: string;
  icon: string;
  gradient: string;
  sort_order: number;
  is_system?: boolean;
}

export interface CustomPresetData {
  id: string;
  category_id: string;
  type: string;
  label: string;
  description: string;
  pattern: number[];
  sort_order: number;
}

export function useCustomPresets() {
  const [categories, setCategories] = useState<CustomCategoryData[]>([]);
  const [presets, setPresets] = useState<CustomPresetData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    const [catRes, presetRes] = await Promise.all([
      supabase.from("custom_categories").select("*").order("sort_order"),
      supabase.from("custom_presets").select("*").order("sort_order"),
    ]);
    if (catRes.data) setCategories(catRes.data as any);
    if (presetRes.data) setPresets(presetRes.data as any);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  // Subscribe to realtime changes
  useEffect(() => {
    const catChannel = supabase.channel("custom_categories_changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "custom_categories" }, () => fetch())
      .subscribe();
    const presetChannel = supabase.channel("custom_presets_changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "custom_presets" }, () => fetch())
      .subscribe();

    return () => {
      supabase.removeChannel(catChannel);
      supabase.removeChannel(presetChannel);
    };
  }, [fetch]);

  // Convert to HapticPreset format
  const hapticPresets: HapticPreset[] = presets.map(p => {
    const cat = categories.find(c => c.id === p.category_id);
    return {
      type: p.type,
      label: p.label,
      category: (cat?.slug || "custom") as any,
      pattern: p.pattern,
      description: p.description,
    };
  });

  return { categories, presets, hapticPresets, loading, refetch: fetch };
}
