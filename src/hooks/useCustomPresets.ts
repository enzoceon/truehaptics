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

const LOCAL_STORAGE_PRESETS = "truehaptics_custom_presets_v1";
const LOCAL_STORAGE_CATS = "truehaptics_custom_categories_v1";

function getLocalCategories(): CustomCategoryData[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_CATS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function getLocalPresets(): CustomPresetData[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_PRESETS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomPresetToPlayground(item: {
  name: string;
  pattern: number[];
  description?: string;
  categorySlug?: string;
  categoryLabel?: string;
}): CustomPresetData {
  const localCats = getLocalCategories();
  const localPresets = getLocalPresets();

  const catSlug = item.categorySlug || "ai_generated";
  let cat = localCats.find((c) => c.slug === catSlug);

  if (!cat) {
    cat = {
      id: `cat-${catSlug}`,
      slug: catSlug,
      label: item.categoryLabel || "AI Generated",
      description: "Tactile patterns designed by TrueHaptics local AI",
      icon: "Bot",
      gradient: "gradient-primary",
      sort_order: 0,
      is_system: false,
    };
    localCats.unshift(cat);
    try {
      localStorage.setItem(LOCAL_STORAGE_CATS, JSON.stringify(localCats));
    } catch {}
  }

  const slugType = `ai-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
  const newPreset: CustomPresetData = {
    id: `preset-${Date.now()}`,
    category_id: cat.id,
    type: slugType,
    label: item.name,
    description: item.description || "AI-generated haptic preset",
    pattern: item.pattern,
    sort_order: localPresets.length,
  };

  localPresets.unshift(newPreset);
  try {
    localStorage.setItem(LOCAL_STORAGE_PRESETS, JSON.stringify(localPresets));
  } catch {}

  // Broadcast change to all listening components
  window.dispatchEvent(new CustomEvent("custom-presets-updated"));

  // Also best-effort insert into Supabase if available
  try {
    supabase
      .from("custom_categories")
      .upsert(
        {
          slug: cat.slug,
          label: cat.label,
          description: cat.description,
          icon: cat.icon,
          gradient: cat.gradient,
        } as any,
        { onConflict: "slug" }
      )
      .select()
      .single()
      .then(({ data: dbCat }) => {
        if (dbCat?.id) {
          supabase.from("custom_presets").insert({
            category_id: dbCat.id,
            type: newPreset.type,
            label: newPreset.label,
            description: newPreset.description,
            pattern: newPreset.pattern,
          } as any);
        }
      })
      .catch(() => {});
  } catch {}

  return newPreset;
}

export function useCustomPresets() {
  const [categories, setCategories] = useState<CustomCategoryData[]>(() => getLocalCategories());
  const [presets, setPresets] = useState<CustomPresetData[]>(() => getLocalPresets());
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    const localCats = getLocalCategories();
    const localPresets = getLocalPresets();

    try {
      const [catRes, presetRes] = await Promise.all([
        supabase.from("custom_categories").select("*").order("sort_order"),
        supabase.from("custom_presets").select("*").order("sort_order"),
      ]);

      const mergedCatsMap = new Map<string, CustomCategoryData>();
      localCats.forEach((c) => mergedCatsMap.set(c.slug, c));
      if (catRes.data) {
        (catRes.data as any[]).forEach((c) => mergedCatsMap.set(c.slug, c));
      }

      const mergedPresetsMap = new Map<string, CustomPresetData>();
      localPresets.forEach((p) => mergedPresetsMap.set(p.type, p));
      if (presetRes.data) {
        (presetRes.data as any[]).forEach((p) => mergedPresetsMap.set(p.type, p));
      }

      setCategories(Array.from(mergedCatsMap.values()));
      setPresets(Array.from(mergedPresetsMap.values()));
    } catch {
      setCategories(localCats);
      setPresets(localPresets);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);

  // Subscribe to local updates
  useEffect(() => {
    const onLocalUpdate = () => fetch();
    window.addEventListener("custom-presets-updated", onLocalUpdate);
    return () => window.removeEventListener("custom-presets-updated", onLocalUpdate);
  }, [fetch]);

  // Subscribe to realtime supabase changes if connected
  useEffect(() => {
    try {
      const catChannel = supabase
        .channel("custom_categories_changes")
        .on("postgres_changes", { event: "*", schema: "public", table: "custom_categories" }, () => fetch())
        .subscribe();
      const presetChannel = supabase
        .channel("custom_presets_changes")
        .on("postgres_changes", { event: "*", schema: "public", table: "custom_presets" }, () => fetch())
        .subscribe();

      return () => {
        supabase.removeChannel(catChannel);
        supabase.removeChannel(presetChannel);
      };
    } catch {}
  }, [fetch]);

  // Convert to HapticPreset format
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
