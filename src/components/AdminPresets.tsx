import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Trash2, Save, Loader2, ChevronDown, ChevronUp, Pencil, X, Play, Square,
  Layers, Zap, FolderPlus, FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { trigger as haptic, triggerCustom, stopVibration } from "@/lib/haptics";

interface CustomCategory {
  id: string;
  slug: string;
  label: string;
  description: string;
  icon: string;
  gradient: string;
  sort_order: number;
}

interface CustomPreset {
  id: string;
  category_id: string;
  type: string;
  label: string;
  description: string;
  pattern: number[];
  sort_order: number;
}

const ICON_OPTIONS = [
  "Zap", "Sparkles", "Music", "Gamepad2", "Heart", "Skull", "Rocket", "Cloud",
  "Sun", "Moon", "Wind", "Droplets", "Compass", "Cog", "Bell", "Film",
  "Hand", "Layers", "Grid2X2", "TreePine", "Lock", "BookOpen",
];

const GRADIENT_OPTIONS = [
  { value: "gradient-primary", label: "Primary" },
  { value: "gradient-accent", label: "Accent" },
  { value: "gradient-success", label: "Success" },
  { value: "gradient-warning", label: "Warning" },
  { value: "gradient-info", label: "Info" },
];

export default function AdminPresets() {
  const [categories, setCategories] = useState<CustomCategory[]>([]);
  const [presets, setPresets] = useState<CustomPreset[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const [editingCat, setEditingCat] = useState<string | null>(null);
  const [editingPreset, setEditingPreset] = useState<string | null>(null);
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [showNewPreset, setShowNewPreset] = useState<string | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // New category form
  const [newCat, setNewCat] = useState({ slug: "", label: "", description: "", icon: "Zap", gradient: "gradient-primary" });
  // New preset form
  const [newPreset, setNewPreset] = useState({ type: "", label: "", description: "", pattern: "" });
  // Edit forms
  const [editCatData, setEditCatData] = useState<Partial<CustomCategory>>({});
  const [editPresetData, setEditPresetData] = useState<Partial<CustomPreset & { patternStr?: string }>>({});

  const fetchAll = useCallback(async () => {
    setLoading(true);
    const [catRes, presetRes] = await Promise.all([
      supabase.from("custom_categories").select("*").order("sort_order"),
      supabase.from("custom_presets").select("*").order("sort_order"),
    ]);
    if (catRes.data) setCategories(catRes.data as any);
    if (presetRes.data) setPresets(presetRes.data as any);
    setLoading(false);
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const presetsForCat = (catId: string) => presets.filter(p => p.category_id === catId);

  // ─── Category CRUD ───
  const handleCreateCategory = async () => {
    if (!newCat.slug || !newCat.label) { toast.error("Slug and label required"); return; }
    setSaving(true);
    haptic("click");
    const { error } = await supabase.from("custom_categories").insert({
      slug: newCat.slug.toLowerCase().replace(/[^a-z0-9_]/g, "_"),
      label: newCat.label,
      description: newCat.description,
      icon: newCat.icon,
      gradient: newCat.gradient,
      sort_order: categories.length,
    } as any);
    if (error) toast.error(error.message);
    else { toast.success("Category created!"); haptic("success"); setShowNewCategory(false); setNewCat({ slug: "", label: "", description: "", icon: "Zap", gradient: "gradient-primary" }); fetchAll(); }
    setSaving(false);
  };

  const handleUpdateCategory = async (id: string) => {
    setSaving(true);
    haptic("click");
    const { error } = await supabase.from("custom_categories").update({
      ...editCatData,
      updated_at: new Date().toISOString(),
    } as any).eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Category updated!"); setEditingCat(null); fetchAll(); }
    setSaving(false);
  };

  const handleDeleteCategory = async (id: string) => {
    haptic("click");
    const { error } = await supabase.from("custom_categories").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Category deleted"); haptic("success"); fetchAll(); }
  };

  // ─── Preset CRUD ───
  const parsePattern = (str: string): number[] | null => {
    try {
      const cleaned = str.replace(/\[|\]/g, "").trim();
      const nums = cleaned.split(",").map(s => {
        const n = parseInt(s.trim(), 10);
        if (isNaN(n) || n < 1 || n > 10000) return null;
        return n;
      });
      if (nums.some(n => n === null)) return null;
      return nums as number[];
    } catch { return null; }
  };

  const handleCreatePreset = async (categoryId: string) => {
    if (!newPreset.type || !newPreset.label || !newPreset.pattern) { toast.error("All fields required"); return; }
    const pattern = parsePattern(newPreset.pattern);
    if (!pattern) { toast.error("Invalid pattern. Use comma-separated numbers 1-10000"); return; }
    setSaving(true);
    haptic("click");
    const catPresets = presetsForCat(categoryId);
    const { error } = await supabase.from("custom_presets").insert({
      category_id: categoryId,
      type: `custom-${newPreset.type.toLowerCase().replace(/[^a-z0-9-]/g, "-")}`,
      label: newPreset.label,
      description: newPreset.description,
      pattern,
      sort_order: catPresets.length,
    } as any);
    if (error) toast.error(error.message);
    else { toast.success("Preset created!"); haptic("success"); setShowNewPreset(null); setNewPreset({ type: "", label: "", description: "", pattern: "" }); fetchAll(); }
    setSaving(false);
  };

  const handleUpdatePreset = async (id: string) => {
    setSaving(true);
    haptic("click");
    const updateData: any = { ...editPresetData, updated_at: new Date().toISOString() };
    if (editPresetData.patternStr) {
      const pattern = parsePattern(editPresetData.patternStr);
      if (!pattern) { toast.error("Invalid pattern"); setSaving(false); return; }
      updateData.pattern = pattern;
    }
    delete updateData.patternStr;
    const { error } = await supabase.from("custom_presets").update(updateData).eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Preset updated!"); setEditingPreset(null); fetchAll(); }
    setSaving(false);
  };

  const handleDeletePreset = async (id: string) => {
    haptic("click");
    const { error } = await supabase.from("custom_presets").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Preset deleted"); fetchAll(); }
  };

  const handlePlayPreset = (id: string, pattern: number[]) => {
    if (playingId === id) { stopVibration(); setPlayingId(null); return; }
    stopVibration();
    triggerCustom(pattern);
    setPlayingId(id);
    const dur = pattern.reduce((a, b) => a + b, 0);
    setTimeout(() => setPlayingId(null), dur + 50);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-lg font-bold text-foreground">Preset Manager</h2>
          <p className="text-xs text-muted-foreground mt-1">
            {categories.length} custom categories · {presets.length} custom presets — live in playground
          </p>
        </div>
        <Button
          onClick={() => { setShowNewCategory(true); haptic("click"); }}
          className="gradient-primary text-primary-foreground font-heading text-xs"
          size="sm"
        >
          <FolderPlus className="w-3.5 h-3.5 mr-1" />
          New Tab
        </Button>
      </div>

      {/* New Category Form */}
      <AnimatePresence>
        {showNewCategory && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-xl border border-primary/30 bg-card p-4 space-y-3 overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-heading font-semibold text-sm text-foreground">Create New Tab</span>
              <button onClick={() => setShowNewCategory(false)}><X className="w-4 h-4 text-muted-foreground" /></button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">Slug (unique ID)</Label>
                <Input value={newCat.slug} onChange={e => setNewCat(p => ({ ...p, slug: e.target.value }))} placeholder="my_category" className="text-xs mt-1" />
              </div>
              <div>
                <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">Display Name</Label>
                <Input value={newCat.label} onChange={e => setNewCat(p => ({ ...p, label: e.target.value }))} placeholder="My Category" className="text-xs mt-1" />
              </div>
            </div>
            <div>
              <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">Description</Label>
              <Input value={newCat.description} onChange={e => setNewCat(p => ({ ...p, description: e.target.value }))} placeholder="Short description" className="text-xs mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">Icon</Label>
                <select
                  value={newCat.icon}
                  onChange={e => setNewCat(p => ({ ...p, icon: e.target.value }))}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-xs mt-1"
                >
                  {ICON_OPTIONS.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">Gradient</Label>
                <select
                  value={newCat.gradient}
                  onChange={e => setNewCat(p => ({ ...p, gradient: e.target.value }))}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-xs mt-1"
                >
                  {GRADIENT_OPTIONS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                </select>
              </div>
            </div>
            <Button onClick={handleCreateCategory} disabled={saving} className="w-full gradient-primary text-primary-foreground font-heading">
              {saving ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <Plus className="w-4 h-4 mr-1" />}
              Create Tab
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Categories List */}
      {categories.length === 0 && !showNewCategory && (
        <div className="text-center py-12">
          <Layers className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-xs text-muted-foreground">No custom categories yet. Create one to get started.</p>
        </div>
      )}

      <div className="space-y-3">
        {categories.map((cat) => {
          const catPresets = presetsForCat(cat.id);
          const isExpanded = expandedCat === cat.id;
          const isEditingThis = editingCat === cat.id;

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between p-3">
                <button
                  onClick={() => setExpandedCat(isExpanded ? null : cat.id)}
                  className="flex items-center gap-3 flex-1 text-left"
                >
                  <div className={`w-8 h-8 rounded-lg ${cat.gradient} flex items-center justify-center`}>
                    <Zap className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-heading font-semibold text-foreground text-xs truncate">{cat.label}</p>
                    <p className="text-[9px] text-muted-foreground">{catPresets.length} presets · {cat.slug}</p>
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                </button>
                <div className="flex items-center gap-1 ml-2">
                  <button onClick={() => { setEditingCat(cat.id); setEditCatData({ label: cat.label, description: cat.description, icon: cat.icon, gradient: cat.gradient }); }}
                    className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center hover:bg-secondary/80">
                    <Pencil className="w-3 h-3 text-muted-foreground" />
                  </button>
                  <button onClick={() => handleDeleteCategory(cat.id)}
                    className="w-7 h-7 rounded-md bg-destructive/10 flex items-center justify-center hover:bg-destructive/20">
                    <Trash2 className="w-3 h-3 text-destructive" />
                  </button>
                </div>
              </div>

              {/* Edit Category Form */}
              <AnimatePresence>
                {isEditingThis && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="px-3 pb-3 space-y-2">
                      <Separator />
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-[9px] uppercase text-muted-foreground">Name</Label>
                          <Input value={editCatData.label || ""} onChange={e => setEditCatData(p => ({ ...p, label: e.target.value }))} className="text-xs mt-0.5" />
                        </div>
                        <div>
                          <Label className="text-[9px] uppercase text-muted-foreground">Description</Label>
                          <Input value={editCatData.description || ""} onChange={e => setEditCatData(p => ({ ...p, description: e.target.value }))} className="text-xs mt-0.5" />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleUpdateCategory(cat.id)} disabled={saving} className="text-xs gradient-primary text-primary-foreground">
                          {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                          <span className="ml-1">Save</span>
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditingCat(null)} className="text-xs">Cancel</Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Expanded Presets */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="px-3 pb-3 space-y-2">
                      <Separator />
                      
                      {catPresets.map((preset) => {
                        const isEditingP = editingPreset === preset.id;
                        const isPlaying = playingId === preset.id;
                        const duration = preset.pattern.reduce((a: number, b: number) => a + b, 0);

                        return (
                          <div key={preset.id} className="rounded-lg border border-border/50 bg-background p-2.5">
                            {isEditingP ? (
                              <div className="space-y-2">
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <Label className="text-[9px] uppercase text-muted-foreground">Label</Label>
                                    <Input value={editPresetData.label || ""} onChange={e => setEditPresetData(p => ({ ...p, label: e.target.value }))} className="text-xs mt-0.5" />
                                  </div>
                                  <div>
                                    <Label className="text-[9px] uppercase text-muted-foreground">Description</Label>
                                    <Input value={editPresetData.description || ""} onChange={e => setEditPresetData(p => ({ ...p, description: e.target.value }))} className="text-xs mt-0.5" />
                                  </div>
                                </div>
                                <div>
                                  <Label className="text-[9px] uppercase text-muted-foreground">Pattern (comma-separated ms)</Label>
                                  <Input
                                    value={editPresetData.patternStr || ""}
                                    onChange={e => setEditPresetData(p => ({ ...p, patternStr: e.target.value }))}
                                    placeholder="20, 30, 40, 50"
                                    className="text-xs mt-0.5 font-mono"
                                  />
                                </div>
                                <div className="flex gap-2">
                                  <Button size="sm" onClick={() => handleUpdatePreset(preset.id)} disabled={saving} className="text-xs gradient-primary text-primary-foreground">
                                    <Save className="w-3 h-3 mr-1" />Save
                                  </Button>
                                  <Button size="sm" variant="ghost" onClick={() => setEditingPreset(null)} className="text-xs">Cancel</Button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 flex-1 min-w-0">
                                  <button onClick={() => handlePlayPreset(preset.id, preset.pattern)}
                                    className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    {isPlaying ? <Square className="w-3 h-3 text-primary" /> : <Play className="w-3 h-3 text-primary" />}
                                  </button>
                                  <div className="min-w-0">
                                    <p className="font-heading font-semibold text-foreground text-[11px] truncate">{preset.label}</p>
                                    <p className="text-[9px] text-muted-foreground truncate">{duration}ms · {preset.pattern.length} seg · {preset.description}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1 ml-2">
                                  <button onClick={() => {
                                    setEditingPreset(preset.id);
                                    setEditPresetData({ label: preset.label, description: preset.description, patternStr: preset.pattern.join(", ") });
                                  }} className="w-6 h-6 rounded bg-secondary flex items-center justify-center">
                                    <Pencil className="w-2.5 h-2.5 text-muted-foreground" />
                                  </button>
                                  <button onClick={() => handleDeletePreset(preset.id)}
                                    className="w-6 h-6 rounded bg-destructive/10 flex items-center justify-center">
                                    <Trash2 className="w-2.5 h-2.5 text-destructive" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {catPresets.length === 0 && (
                        <p className="text-[10px] text-muted-foreground text-center py-3">No presets in this tab yet</p>
                      )}

                      {/* New Preset Form */}
                      {showNewPreset === cat.id ? (
                        <div className="rounded-lg border border-primary/30 bg-card p-3 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-heading font-semibold text-foreground">New Preset</span>
                            <button onClick={() => setShowNewPreset(null)}><X className="w-3.5 h-3.5 text-muted-foreground" /></button>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <Label className="text-[9px] uppercase text-muted-foreground">Type ID</Label>
                              <Input value={newPreset.type} onChange={e => setNewPreset(p => ({ ...p, type: e.target.value }))} placeholder="my-preset" className="text-xs mt-0.5" />
                            </div>
                            <div>
                              <Label className="text-[9px] uppercase text-muted-foreground">Label</Label>
                              <Input value={newPreset.label} onChange={e => setNewPreset(p => ({ ...p, label: e.target.value }))} placeholder="My Preset" className="text-xs mt-0.5" />
                            </div>
                          </div>
                          <div>
                            <Label className="text-[9px] uppercase text-muted-foreground">Description</Label>
                            <Input value={newPreset.description} onChange={e => setNewPreset(p => ({ ...p, description: e.target.value }))} placeholder="What it feels like" className="text-xs mt-0.5" />
                          </div>
                          <div>
                            <Label className="text-[9px] uppercase text-muted-foreground">Pattern (comma-separated ms values)</Label>
                            <Input
                              value={newPreset.pattern}
                              onChange={e => setNewPreset(p => ({ ...p, pattern: e.target.value }))}
                              placeholder="20, 40, 60, 40, 20"
                              className="text-xs mt-0.5 font-mono"
                            />
                          </div>
                          <Button onClick={() => handleCreatePreset(cat.id)} disabled={saving} size="sm" className="w-full text-xs gradient-primary text-primary-foreground">
                            {saving ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <Plus className="w-3 h-3 mr-1" />}
                            Add Preset
                          </Button>
                        </div>
                      ) : (
                        <button
                          onClick={() => { setShowNewPreset(cat.id); setNewPreset({ type: "", label: "", description: "", pattern: "" }); }}
                          className="w-full py-2 rounded-lg border border-dashed border-border text-[10px] text-muted-foreground font-heading hover:border-primary/30 hover:text-primary transition-colors flex items-center justify-center gap-1"
                        >
                          <Plus className="w-3 h-3" />
                          Add Preset
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
