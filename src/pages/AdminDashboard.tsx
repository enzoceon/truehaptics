import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, LogOut, Users, Bot, Shield, Settings, 
  Plus, Trash2, Check, X, Loader2, Eye, EyeOff, ToggleLeft, ToggleRight, Layers, Vibrate,
  Menu, ChevronRight, Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Save, Play, Square } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAdmin } from "@/hooks/useAdmin";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { trigger as haptic } from "@/lib/haptics";
import AdminPresets from "@/components/AdminPresets";
import { triggerCustom, stopVibration } from "@/lib/haptics";
import { supabase } from "@/integrations/supabase/client";

type Tab = "overview" | "admins" | "ai" | "presets" | "library";

interface AIProvider {
  id: string;
  provider: string;
  api_key: string | null;
  model: string | null;
  is_active: boolean;
}

interface AdminEmail {
  id?: string;
  email: string;
  created_at?: string;
}

const NAV_ITEMS: { id: Tab; label: string; icon: typeof Settings }[] = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "presets", label: "Presets", icon: Layers },
  { id: "library", label: "Library", icon: Vibrate },
  { id: "admins", label: "Admins", icon: Users },
  { id: "ai", label: "AI Config", icon: Bot },
];

export default function AdminDashboard() {
  const { user, isAdmin, loading, signOut } = useAdmin();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      navigate("/admin", { replace: true });
    }
  }, [user, isAdmin, loading, navigate]);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !isAdmin) return null;

  const handleSignOut = async () => {
    haptic("click");
    await signOut();
    navigate("/admin");
  };

  const handleTabChange = (t: Tab) => {
    haptic("selection");
    setTab(t);
    setSidebarOpen(false);
  };

  return (
    <div className="fixed inset-0 flex bg-background">
      {/* Sidebar overlay for mobile */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: sidebarOpen ? 0 : -280 }}
        transition={{ type: "spring", stiffness: 400, damping: 35 }}
        className="fixed top-0 left-0 bottom-0 w-[260px] bg-card border-r border-border z-50 flex flex-col lg:relative lg:translate-x-0"
        style={{ transform: undefined }}
      >
        {/* Sidebar header */}
        <div className="flex items-center gap-2 px-4 h-14 border-b border-border/50 flex-shrink-0">
          <div className="w-8 h-8 rounded-[10px] gradient-primary flex items-center justify-center">
            <Activity className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="font-heading font-bold text-foreground text-sm block leading-tight">Admin Panel</span>
            <span className="text-[9px] text-muted-foreground font-heading truncate block">{user.email}</span>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-heading font-semibold transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
                {isActive && <ChevronRight className="w-3 h-3 ml-auto" />}
              </button>
            );
          })}
        </nav>

        {/* Sidebar footer */}
        <div className="px-3 py-3 border-t border-border/50">
          <Button variant="ghost" onClick={handleSignOut} className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground font-heading text-xs">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
          <Button variant="ghost" onClick={() => navigate("/")} className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground font-heading text-xs mt-1">
            <Home className="w-4 h-4" />
            Back to App
          </Button>
        </div>
      </motion.aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="flex items-center gap-3 px-4 h-14 border-b border-border/50 glass flex-shrink-0 z-30 lg:hidden">
          <button onClick={() => { setSidebarOpen(true); haptic("click"); }}>
            <Menu className="w-5 h-5 text-foreground" />
          </button>
          <span className="font-heading font-bold text-foreground text-sm">
            {NAV_ITEMS.find(n => n.id === tab)?.label || "Admin"}
          </span>
        </header>

        {/* Desktop header */}
        <header className="hidden lg:flex items-center justify-between px-6 h-14 border-b border-border/50 flex-shrink-0">
          <h1 className="font-heading text-lg font-bold text-foreground">
            {NAV_ITEMS.find(n => n.id === tab)?.label || "Admin"}
          </h1>
          <span className="text-xs text-muted-foreground font-heading">{user.email}</span>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 lg:px-6 py-5 scrollbar-hide">
          {tab === "overview" && <OverviewTab user={user} />}
          {tab === "presets" && <AdminPresets />}
          {tab === "library" && <LibraryTab />}
          {tab === "admins" && <AdminsTab currentUserId={user.id} />}
          {tab === "ai" && <AIConfigTab />}
        </div>
      </div>
    </div>
  );
}

/* ─── Overview Tab ─── */
function OverviewTab({ user }: { user: { email?: string } }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Dashboard</h2>
        <p className="text-xs text-muted-foreground mt-1">Manage your TrueHaptics platform</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: Shield, label: "Role", value: "Admin", gradient: "gradient-primary" },
          { icon: Users, label: "Account", value: user.email?.split("@")[0] || "—", gradient: "gradient-accent" },
          { icon: Bot, label: "AI Status", value: "Active", gradient: "gradient-success" },
          { icon: Activity, label: "Presets", value: "50,000", gradient: "gradient-warning" },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="rounded-xl border border-border p-4 bg-card"
          >
            <div className={`w-9 h-9 rounded-lg ${card.gradient} flex items-center justify-center mb-2`}>
              <card.icon className="w-4 h-4 text-primary-foreground" />
            </div>
            <p className="text-[10px] text-muted-foreground font-heading">{card.label}</p>
            <p className="font-heading font-bold text-foreground text-sm">{card.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Library Tab ─── */
function LibraryPresetItemInline({ preset }: { preset: any }) {
  const [editing, setEditing] = useState(false);
  const [label, setLabel] = useState(preset.label);
  const [desc, setDesc] = useState(preset.description || "");
  const [playing, setPlaying] = useState(false);
  const patArr = Array.isArray(preset.pattern) ? preset.pattern : [preset.pattern];
  const dur = patArr.reduce((a: number, b: number) => a + b, 0);

  const handlePlay = () => {
    if (playing) { stopVibration(); setPlaying(false); return; }
    triggerCustom(patArr);
    setPlaying(true);
    setTimeout(() => setPlaying(false), dur + 50);
  };

  const handleSave = async () => {
    await supabase.from("custom_presets").upsert({
      type: preset.type,
      label,
      description: desc,
      pattern: patArr,
      category_id: preset.category,
      source_type: preset.type,
      is_system: true,
    } as any, { onConflict: "type" });
    toast.success("Override saved");
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="rounded-lg border border-primary/30 bg-background p-2.5 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-[9px] uppercase text-muted-foreground">Label</Label>
            <Input value={label} onChange={e => setLabel(e.target.value)} className="text-xs mt-0.5" />
          </div>
          <div>
            <Label className="text-[9px] uppercase text-muted-foreground">Description</Label>
            <Input value={desc} onChange={e => setDesc(e.target.value)} className="text-xs mt-0.5" />
          </div>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={handleSave} className="text-xs gradient-primary text-primary-foreground">
            <Save className="w-3 h-3 mr-1" /> Save
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setEditing(false)} className="text-xs">Cancel</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between py-1.5 px-2 rounded-md bg-background group">
      <div className="min-w-0 flex-1">
        <p className="font-heading text-[11px] font-semibold text-foreground truncate">{preset.label}</p>
        <p className="text-[9px] text-muted-foreground truncate">{preset.description}</p>
      </div>
      <div className="flex items-center gap-1 ml-2 flex-shrink-0">
        <span className="text-[9px] text-muted-foreground font-heading">{dur}ms</span>
        <button onClick={handlePlay} className="w-6 h-6 rounded flex items-center justify-center hover:bg-secondary">
          {playing ? <Square className="w-3 h-3 text-primary" /> : <Play className="w-3 h-3 text-muted-foreground" />}
        </button>
        <button onClick={() => setEditing(true)} className="w-6 h-6 rounded flex items-center justify-center hover:bg-secondary opacity-0 group-hover:opacity-100 transition-opacity">
          <Pencil className="w-3 h-3 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}

function LibraryTab() {
  const allPresets = useMemo(() => {
    const { getAllPresets, getAllCategories, getCategoryLabel } = require("@/lib/haptics");
    return { presets: getAllPresets() as any[], categories: getAllCategories() as string[], getCategoryLabel };
  }, []);

  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const [searchQ, setSearchQ] = useState("");

  const catCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    allPresets.presets.forEach((p: any) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [allPresets.presets]);

  const filteredCats = searchQ
    ? allPresets.categories.filter((c: string) =>
        allPresets.getCategoryLabel(c).toLowerCase().includes(searchQ.toLowerCase()) ||
        c.includes(searchQ.toLowerCase())
      )
    : allPresets.categories;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Built-in Library</h2>
        <p className="text-xs text-muted-foreground mt-1">
          {allPresets.presets.length.toLocaleString()} presets across {allPresets.categories.length} categories — tap to edit
        </p>
      </div>

      <input
        type="text"
        value={searchQ}
        onChange={(e) => setSearchQ(e.target.value)}
        placeholder="Search categories..."
        className="w-full h-9 px-3 rounded-lg border border-border bg-card text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/30"
      />

      <div className="space-y-2 max-h-[calc(100vh-240px)] overflow-y-auto scrollbar-hide">
        {filteredCats.map((cat: string) => {
          const label = allPresets.getCategoryLabel(cat);
          const count = catCounts[cat] || 0;
          const isExpanded = expandedCat === cat;
          const catPresets = isExpanded
            ? allPresets.presets.filter((p: any) => p.category === cat)
            : [];

          return (
            <div key={cat} className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                onClick={() => setExpandedCat(isExpanded ? null : cat)}
                className="w-full flex items-center justify-between p-3 text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Vibrate className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="font-heading font-semibold text-xs text-foreground truncate">{label}</span>
                </div>
                <span className="text-[10px] text-muted-foreground font-heading flex-shrink-0 ml-2">{count} presets</span>
              </button>

              {isExpanded && catPresets.length > 0 && (
                <div className="px-3 pb-3 space-y-1 border-t border-border/50 pt-2 max-h-64 overflow-y-auto scrollbar-hide">
                  {catPresets.map((p: any, i: number) => {
                    return <LibraryPresetItemInline key={i} preset={p} />;
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Admins Tab ─── */
function AdminsTab({ currentUserId }: { currentUserId: string }) {
  const [admins, setAdmins] = useState<AdminEmail[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const [adding, setAdding] = useState(false);
  const [loadingAdmins, setLoadingAdmins] = useState(true);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const fetchAdmins = useCallback(async () => {
    setLoadingAdmins(true);
    try {
      const { data, error } = await supabase.functions.invoke("manage-admin", {
        body: { action: "list" },
      });
      if (data?.admins) setAdmins(data.admins);
    } catch (e) {
      console.error(e);
    }
    setLoadingAdmins(false);
  }, []);

  useEffect(() => {
    fetchAdmins();
  }, [fetchAdmins]);

  const handleAddAdmin = async () => {
    const email = newEmail.trim();
    if (!email) return;
    setAdding(true);
    haptic("click");

    const { data, error } = await supabase.functions.invoke("manage-admin", {
      body: { action: "add", email },
    });

    if (error) {
      toast.error(error.message || "Failed to add admin");
    } else {
      haptic("success");
      toast.success(data?.message || `${email} added as admin`);
      setNewEmail("");
      fetchAdmins();
    }
    setAdding(false);
  };

  const handleRemoveAdmin = async (admin: AdminEmail) => {
    haptic("click");
    setRemovingId(admin.id || null);

    const { data, error } = await supabase.functions.invoke("manage-admin", {
      body: { action: "remove", email: admin.email },
    });

    if (error || data?.error) {
      toast.error(data?.error || error?.message || "Failed to remove admin");
    } else {
      haptic("success");
      toast.success(data?.message || "Admin removed");
      fetchAdmins();
    }
    setRemovingId(null);
  };

  // Check if current user's email matches
  const { user: currentUser } = useAdmin();
  const currentEmail = currentUser?.email?.toLowerCase() || "";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Admin Management</h2>
        <p className="text-xs text-muted-foreground mt-1">Add or remove admins by email — no verification needed</p>
      </div>

      {/* Add admin */}
      <div className="flex gap-2">
        <Input
          type="email"
          placeholder="admin@example.com"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddAdmin()}
          className="flex-1"
        />
        <Button onClick={handleAddAdmin} disabled={adding || !newEmail.trim()} className="gradient-primary text-primary-foreground font-heading">
          {adding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          Add
        </Button>
      </div>

      {/* Admin list */}
      <div className="space-y-2">
        {loadingAdmins ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
          </div>
        ) : admins.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-8">No admins found</p>
        ) : (
          admins.map((admin) => (
            <motion.div
              key={admin.id || admin.email}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-3 rounded-xl border border-border bg-card"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center">
                  <Shield className="w-4 h-4 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground text-xs">{admin.email || "Unknown"}</p>
                  <p className="text-[9px] text-muted-foreground">
                    {admin.email === currentEmail ? "You" : "Admin"}
                  </p>
                </div>
              </div>
              {admin.email !== currentEmail && (
                <button
                  onClick={() => handleRemoveAdmin(admin)}
                  disabled={removingId === admin.id}
                  className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center hover:bg-destructive/20 transition-colors disabled:opacity-50"
                >
                  {removingId === admin.id ? (
                    <Loader2 className="w-3.5 h-3.5 text-destructive animate-spin" />
                  ) : (
                    <Trash2 className="w-3.5 h-3.5 text-destructive" />
                  )}
                </button>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

/* ─── AI Config Tab ─── */
function AIConfigTab() {
  const [providers, setProviders] = useState<AIProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [editingKey, setEditingKey] = useState<Record<string, string>>({});

  const fetchProviders = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("ai_settings")
      .select("*")
      .order("provider");

    if (data) {
      setProviders(data as unknown as AIProvider[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProviders();
  }, [fetchProviders]);

  const toggleProvider = async (provider: AIProvider) => {
    haptic("toggle-on");

    if (!provider.is_active) {
      await supabase.from("ai_settings").update({ is_active: false } as any).neq("id", provider.id);
      await supabase.from("ai_settings").update({ is_active: true } as any).eq("id", provider.id);
    } else {
      await supabase.from("ai_settings").update({ is_active: false } as any).eq("id", provider.id);
      await supabase.from("ai_settings").update({ is_active: true } as any).eq("provider", "lovable");
    }

    toast.success(`Switched to ${provider.is_active ? "Lovable AI" : provider.provider}`);
    fetchProviders();
  };

  const saveApiKey = async (provider: AIProvider) => {
    const key = editingKey[provider.id];
    if (key === undefined) return;

    haptic("click");
    await supabase
      .from("ai_settings")
      .update({ api_key: key || null } as any)
      .eq("id", provider.id);

    toast.success(`API key ${key ? "saved" : "removed"} for ${provider.provider}`);
    setEditingKey((prev) => {
      const next = { ...prev };
      delete next[provider.id];
      return next;
    });
    fetchProviders();
  };

  const providerLabels: Record<string, { name: string; gradient: string }> = {
    lovable: { name: "Lovable AI (Default)", gradient: "gradient-primary" },
    openai: { name: "OpenAI", gradient: "gradient-success" },
    anthropic: { name: "Anthropic", gradient: "gradient-accent" },
    google: { name: "Google AI", gradient: "gradient-info" },
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">AI Configuration</h2>
        <p className="text-xs text-muted-foreground mt-1">Configure which AI provider powers the AI Builder</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-8">
          <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="space-y-3">
          {providers.map((provider) => {
            const info = providerLabels[provider.provider] || { name: provider.provider, gradient: "gradient-primary" };
            const isEditing = editingKey[provider.id] !== undefined;

            return (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-border bg-card overflow-hidden"
              >
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg ${info.gradient} flex items-center justify-center`}>
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-foreground text-xs">{info.name}</p>
                      <p className="text-[9px] text-muted-foreground">{provider.model || "—"}</p>
                    </div>
                  </div>

                  <button onClick={() => toggleProvider(provider)} className="flex items-center">
                    {provider.is_active ? (
                      <ToggleRight className="w-8 h-8 text-primary" />
                    ) : (
                      <ToggleLeft className="w-8 h-8 text-muted-foreground" />
                    )}
                  </button>
                </div>

                {provider.provider !== "lovable" && (
                  <div className="px-4 pb-4 pt-0">
                    <Separator className="mb-3" />
                    <Label className="font-heading text-[10px] text-muted-foreground uppercase tracking-wider">
                      API Key
                    </Label>
                    <div className="flex gap-2 mt-1.5">
                      <div className="relative flex-1">
                        <Input
                          type={showKeys[provider.id] ? "text" : "password"}
                          placeholder="sk-..."
                          value={isEditing ? editingKey[provider.id] : (provider.api_key || "")}
                          onChange={(e) =>
                            setEditingKey((prev) => ({ ...prev, [provider.id]: e.target.value }))
                          }
                          className="pr-10 text-xs"
                        />
                        <button
                          onClick={() => setShowKeys((prev) => ({ ...prev, [provider.id]: !prev[provider.id] }))}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showKeys[provider.id] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      {isEditing && (
                        <div className="flex gap-1">
                          <Button size="icon" variant="ghost" onClick={() => saveApiKey(provider)} className="h-10 w-10">
                            <Check className="w-4 h-4 text-success" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() =>
                              setEditingKey((prev) => {
                                const next = { ...prev };
                                delete next[provider.id];
                                return next;
                              })
                            }
                            className="h-10 w-10"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
