import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, LogOut, Users, Bot, Shield, Settings, ChevronRight,
  Plus, Trash2, Check, X, Loader2, Eye, EyeOff, ToggleLeft, ToggleRight, Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAdmin } from "@/hooks/useAdmin";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { trigger as haptic } from "@/lib/haptics";
import AdminPresets from "@/components/AdminPresets";

type Tab = "overview" | "admins" | "ai" | "presets";

interface AIProvider {
  id: string;
  provider: string;
  api_key: string | null;
  model: string | null;
  is_active: boolean;
}

interface AdminUser {
  id: string;
  user_id: string;
  email: string;
  created_at: string;
}

export default function AdminDashboard() {
  const { user, isAdmin, loading, signOut } = useAdmin();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("overview");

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

  return (
    <div className="fixed inset-0 flex flex-col bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-4 h-14 border-b border-border/50 glass flex-shrink-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[10px] gradient-primary flex items-center justify-center">
            <Activity className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <span className="font-heading font-bold text-foreground text-sm block leading-tight">Admin Panel</span>
            <span className="text-[9px] text-muted-foreground font-heading">{user.email}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={handleSignOut}>
          <LogOut className="w-4 h-4" />
        </Button>
      </header>

      {/* Tab navigation */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-border/30 flex-shrink-0 overflow-x-auto scrollbar-hide">
        {([
          { id: "overview" as Tab, label: "Overview", icon: Settings },
          { id: "presets" as Tab, label: "Presets", icon: Layers },
          { id: "admins" as Tab, label: "Admins", icon: Users },
          { id: "ai" as Tab, label: "AI Config", icon: Bot },
        ]).map((t) => (
          <button
            key={t.id}
            onClick={() => { setTab(t.id); haptic("selection"); }}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-heading font-semibold transition-colors whitespace-nowrap ${
              tab === t.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <t.icon className="w-3.5 h-3.5" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-5 scrollbar-hide">
        {tab === "overview" && <OverviewTab user={user} />}
        {tab === "presets" && <AdminPresets />}
        {tab === "admins" && <AdminsTab currentUserId={user.id} />}
        {tab === "ai" && <AIConfigTab />}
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
          { icon: Activity, label: "Presets", value: "40,000", gradient: "gradient-warning" },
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

/* ─── Admins Tab ─── */
function AdminsTab({ currentUserId }: { currentUserId: string }) {
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const [adding, setAdding] = useState(false);
  const [loadingAdmins, setLoadingAdmins] = useState(true);

  const fetchAdmins = useCallback(async () => {
    setLoadingAdmins(true);
    const { data } = await supabase
      .from("user_roles")
      .select("id, user_id, created_at")
      .eq("role", "admin");

    if (data) {
      // Fetch emails for each admin
      const adminList: AdminUser[] = [];
      for (const role of data) {
        const { data: userData } = await supabase.auth.admin.getUserById(role.user_id).catch(() => ({ data: null }));
        adminList.push({
          id: role.id,
          user_id: role.user_id,
          email: (userData as any)?.user?.email || role.user_id.slice(0, 8) + "...",
          created_at: role.created_at,
        });
      }
      setAdmins(adminList);
    }
    setLoadingAdmins(false);
  }, []);

  useEffect(() => {
    fetchAdmins();
  }, [fetchAdmins]);

  const handleAddAdmin = async () => {
    if (!newEmail.trim()) return;
    setAdding(true);
    haptic("click");

    // Look up user by email - we need to invite them first if they don't exist
    // For now, we'll create the role entry once they sign up via the trigger
    // But we can also pre-add by creating a placeholder
    const { data: existingUsers } = await supabase
      .from("user_roles")
      .select("id")
      .limit(1);

    // Use edge function or direct insert approach
    // For simplicity, we'll use the admin API to invite
    const { data: inviteData, error: inviteError } = await supabase.auth.admin
      .inviteUserByEmail(newEmail.trim())
      .catch(() => ({ data: null, error: { message: "Cannot invite - using OTP flow instead" } }));

    if (inviteError) {
      // Fallback: send OTP to create user, then add role
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: newEmail.trim(),
        options: { shouldCreateUser: true, data: { pending_admin: true } },
      });

      if (otpError) {
        toast.error(otpError.message);
        setAdding(false);
        return;
      }

      toast.success(`Invitation sent to ${newEmail}. They'll become admin after verifying.`);
    } else {
      // Add admin role for the invited user
      if (inviteData?.user) {
        await supabase.from("user_roles").insert({
          user_id: inviteData.user.id,
          role: "admin" as any,
        });
      }
      toast.success(`Admin added: ${newEmail}`);
    }

    setNewEmail("");
    setAdding(false);
    fetchAdmins();
  };

  const handleRemoveAdmin = async (admin: AdminUser) => {
    if (admin.user_id === currentUserId) {
      haptic("error");
      toast.error("You cannot remove yourself as admin");
      return;
    }

    haptic("click");
    const { error } = await supabase
      .from("user_roles")
      .delete()
      .eq("id", admin.id);

    if (error) {
      toast.error(error.message);
    } else {
      haptic("success");
      toast.success(`Removed admin: ${admin.email}`);
      fetchAdmins();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Admin Management</h2>
        <p className="text-xs text-muted-foreground mt-1">Add or remove admin accounts</p>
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
              key={admin.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-3 rounded-xl border border-border bg-card"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center">
                  <Shield className="w-4 h-4 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground text-xs">{admin.email}</p>
                  <p className="text-[9px] text-muted-foreground">
                    {admin.user_id === currentUserId ? "You" : "Admin"}
                  </p>
                </div>
              </div>
              {admin.user_id !== currentUserId && (
                <button
                  onClick={() => handleRemoveAdmin(admin)}
                  className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center hover:bg-destructive/20 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5 text-destructive" />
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
      // Deactivate all others first, activate this one
      await supabase.from("ai_settings").update({ is_active: false } as any).neq("id", provider.id);
      await supabase.from("ai_settings").update({ is_active: true } as any).eq("id", provider.id);
    } else {
      // Activate lovable as fallback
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
                            <X className="w-4 h-4 text-destructive" />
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

      <div className="rounded-xl border border-border/50 p-4 bg-card/50">
        <p className="text-[10px] text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Note:</strong> Lovable AI is the default and requires no API key.
          To use a different provider, enter your API key and toggle it active. Only one provider can be active at a time.
        </p>
      </div>
    </div>
  );
}
