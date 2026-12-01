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

/**
 * Read-only hook for loading curated presets.
 * Public writes/pushes to Playground or database are intentionally disabled.
 */
export function useCustomPresets() {
  const [categories, setCategories] = useState<CustomCategoryData[]>([]);
  const [presets, setPresets] = useState<CustomPresetData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    try {
      const [catRes, presetRes] = await Promise.all([
        supabase.from("custom_categories").select("*").order("sort_order"),
        supabase.from("custom_presets").select("*").order("sort_order"),
      ]);

      setCategories(Array.isArray(catRes.data) ? (catRes.data as CustomCategoryData[]) : []);
      setPresets(Array.isArray(presetRes.data) ? (presetRes.data as CustomPresetData[]) : []);
    } catch {
      setCategories([]);
      setPresets([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);

  const hapticPresets: HapticPreset[] = presets.map((p) => {
    const cat = categories.find((c) => c.id === p.category_id || c.slug === p.category_id);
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
