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
 * Local-only read-only stub. External Supabase writes/polling are disabled.
 */
export function useCustomPresets() {
  return {
    categories: [] as CustomCategoryData[],
    presets: [] as CustomPresetData[],
    hapticPresets: [] as HapticPreset[],
    loading: false,
    refetch: async () => {},
  };
}
