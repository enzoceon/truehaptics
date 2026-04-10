import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Copy, Check, Zap, Terminal, Layers, Globe, Smartphone, Tablet, Monitor, Code2, Gauge, Palette, Activity, Vibrate, User, LogOut, Pencil, Camera, Loader2 } from "lucide-react";
import HapticPlayground from "@/components/HapticPlayground";
import PatternBuilder from "@/components/PatternBuilder";
import CodeExamples from "@/components/CodeExamples";
import FAQSection from "@/components/FAQSection";
import AIPromptSection from "@/components/AIPromptSection";
import AIBuilder from "@/components/AIBuilder";
import Onboarding from "@/components/Onboarding";
import BottomTabs, { type TabId } from "@/components/BottomTabs";
import { AuthDialog } from "@/components/AuthDialog";
import { UserOnboarding } from "@/components/UserOnboarding";
import { useHaptics } from "@/hooks/useHaptics";
import { useAuth } from "@/hooks/useAuth";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useIsMobile } from "@/hooks/use-mobile";
import { LIBRARY_CATEGORY_COUNT, LIBRARY_PRESET_COUNT, trigger as haptic } from "@/lib/haptics";
import { toast } from "sonner";

const ONBOARDING_KEY = "truehaptics_onboarded";

const TAB_ROUTE_MAP: Record<string, TabId> = {
  "/playground": "playground",
  "/editor": "builder",
  "/ai-builder": "ai",
  "/docs": "docs",
};

const ROUTE_TAB_MAP: Record<TabId, string> = {
  playground: "/playground",
  builder: "/editor",
  ai: "/ai-builder",
  docs: "/docs",
};

export default function Index({ initialTab }: { initialTab?: TabId }) {
  const { trigger, isSupported, isMobile: hapticMobile } = useHaptics();
  const { user, profile, loading: authLoading, signOut, needsOnboarding, refreshProfile, updateProfile } = useAuth();
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const location = useLocation();
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem(ONBOARDING_KEY);
  });
  const [activeTab, setActiveTab] = useState<TabId>(initialTab || TAB_ROUTE_MAP[location.pathname] || "playground");
  const [tabsVisible, setTabsVisible] = useState(true);
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [showUserOnboarding, setShowUserOnboarding] = useState(false);
  const [showProfileSheet, setShowProfileSheet] = useState(false);
  const playgroundScrollRef = useRef<HTMLDivElement>(null);
  const lastScrollTop = useRef(0);
  const [tempName, setTempName] = useState(profile?.display_name || "");
  const [showNameSheet, setShowNameSheet] = useState(false);
  const [showAvatarSheet, setShowAvatarSheet] = useState(false);
  const [savingName, setSavingName] = useState(false);
  const [savingAvatarId, setSavingAvatarId] = useState<string | null>(null);
  const [deviceType, setDeviceType] = useState<"mobile" | "tablet" | "desktop">("mobile");
  const [visitedTabs, setVisitedTabs] = useState<Record<TabId, boolean>>({
    playground: (initialTab || TAB_ROUTE_MAP[location.pathname] || "playground") === "playground",
    builder: false,
    ai: false,
    docs: false,
  });

  useEffect(() => {
    setTempName(profile?.display_name || "");
  }, [profile?.display_name]);

  useEffect(() => {
    const syncDeviceType = () => {
      const width = window.innerWidth;
      if (width < 768) setDeviceType("mobile");
      else if (width < 1024) setDeviceType("tablet");
      else setDeviceType("desktop");
    };

    syncDeviceType();
    window.addEventListener("resize", syncDeviceType);
    return () => window.removeEventListener("resize", syncDeviceType);
  }, []);

  const completeOnboarding = () => {
    localStorage.setItem(ONBOARDING_KEY, "1");
    setShowOnboarding(false);
    trigger("success" as any);
  };

  // Show user onboarding after login if not onboarded
  useEffect(() => {
    if (authLoading) return;

    if (user && (!profile || !profile.onboarded)) {
      setShowUserOnboarding(true);
      return;
    }

    setShowUserOnboarding(false);
  }, [authLoading, user, profile]);

  // Sync URL when tab changes
  const handleTabChange = useCallback((tab: TabId) => {
    setActiveTab(tab);
    setVisitedTabs((prev) => (prev[tab] ? prev : { ...prev, [tab]: true }));
    const route = ROUTE_TAB_MAP[tab];
    if (route && location.pathname !== route) {
      navigate(route, { replace: true });
    }
  }, [navigate, location.pathname]);

  // Listen for tab switch events from AI Builder
  useEffect(() => {
    const handler = (e: Event) => {
      const tab = (e as CustomEvent).detail?.tab as TabId;
      if (tab) handleTabChange(tab);
    };
    window.addEventListener("switch-tab", handler);
    return () => window.removeEventListener("switch-tab", handler);
  }, []);

  const handleScroll = useCallback(() => {
    const el = playgroundScrollRef.current;
    if (!el) return;
    const st = el.scrollTop;
    const delta = st - lastScrollTop.current;
    const atBottom = st + el.clientHeight >= el.scrollHeight - 10;
    if (atBottom) {
      setTabsVisible(true);
    } else if (delta > 8 && st > 40) {
      setTabsVisible(false);
    } else if (delta < -8) {
      setTabsVisible(true);
    }
    lastScrollTop.current = st;
  }, []);

  const handleDoubleTap = useCallback((tab: TabId) => {
    trigger("click" as any);
    if (tab === "playground") {
      playgroundScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [trigger]);

  useEffect(() => {
    if (activeTab !== "playground") {
      setTabsVisible(true);
    }
  }, [activeTab]);

  useEffect(() => {
    setVisitedTabs((prev) => (prev[activeTab] ? prev : { ...prev, [activeTab]: true }));
  }, [activeTab]);

  const handleProfileClick = () => {
    haptic("click");
    if (user) {
      setShowProfileSheet(true);
    } else {
      setShowAuthDialog(true);
    }
  };

  const handleSignOut = async () => {
    haptic("click");
    await signOut();
    setShowProfileSheet(false);
  };

  const AVATAR_PRESETS: { id: string; label: string; url: string; bg: string }[] = [
    { id: "avatar_blue", label: "Blue", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=blue&backgroundColor=b6e3f4", bg: "bg-blue-500/20" },
    { id: "avatar_orange", label: "Orange", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=orange&backgroundColor=ffdfbf", bg: "bg-orange-500/20" },
    { id: "avatar_green", label: "Green", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=green&backgroundColor=c0f0c0", bg: "bg-green-500/20" },
    { id: "avatar_purple", label: "Purple", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=purple&backgroundColor=d5b8ff", bg: "bg-purple-500/20" },
    { id: "avatar_red", label: "Red", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=red&backgroundColor=ffc0c0", bg: "bg-red-500/20" },
    { id: "avatar_cyan", label: "Cyan", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=cyan&backgroundColor=b8f0f0", bg: "bg-cyan-500/20" },
    { id: "avatar_pink", label: "Pink", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=pink&backgroundColor=ffd6e8", bg: "bg-pink-500/20" },
    { id: "avatar_amber", label: "Amber", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=amber&backgroundColor=ffe0a0", bg: "bg-amber-500/20" },
    { id: "avatar_indigo", label: "Indigo", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=indigo&backgroundColor=c8c8ff", bg: "bg-indigo-500/20" },
    { id: "avatar_teal", label: "Teal", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=teal&backgroundColor=b0e0d0", bg: "bg-teal-500/20" },
    { id: "avatar_slate", label: "Slate", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=slate&backgroundColor=d0d0d0", bg: "bg-slate-500/20" },
    { id: "avatar_rose", label: "Rose", url: "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=rose&backgroundColor=ffc8d8", bg: "bg-rose-500/20" },
  ];

  const getAvatarUrl = (avatarId: string | null | undefined) => {
    if (!avatarId) return null;
    const preset = AVATAR_PRESETS.find(a => a.id === avatarId);
    return preset?.url || null;
  };


  const handleSaveName = async () => {
    if (!user || savingName) return;
    const nextName = tempName.trim().slice(0, 20);
    setSavingName(true);
    const { error } = await updateProfile({ display_name: nextName || null });
    setSavingName(false);
    if (error) {
      if (!isMobile) toast.error("Failed to save name");
      return;
    }
    await refreshProfile();
    setShowNameSheet(false);
    if (!isMobile) toast.success("Name updated");
    haptic("success");
  };

  const handleChangeAvatar = async (avatarId: string) => {
    if (!user || savingAvatarId) return;
    setSavingAvatarId(avatarId);
    const { error } = await updateProfile({ avatar: avatarId });
    setSavingAvatarId(null);
    if (error) {
      if (!isMobile) toast.error("Failed to save avatar");
      return;
    }
    await refreshProfile();
    setShowAvatarSheet(false);
    if (!isMobile) toast.success("Avatar updated");
    haptic("success");
  };

  const openNestedProfileSheet = useCallback((target: "name" | "avatar") => {
    const openTarget = () => {
      if (target === "name") setShowNameSheet(true);
      else setShowAvatarSheet(true);
    };

    if (isMobile && showProfileSheet) {
      setShowProfileSheet(false);
      window.setTimeout(openTarget, 180);
      return;
    }

    openTarget();
  }, [isMobile, showProfileSheet]);

  const userAvatarUrl = getAvatarUrl(profile?.avatar);
  const StatusIcon = deviceType === "desktop" ? Monitor : deviceType === "tablet" ? Tablet : Smartphone;
  const statusText = !isSupported ? "Unsupported" : deviceType === "desktop" ? "Visual Mode" : hapticMobile ? "Haptics Active" : "Visual Mode";
  const statusDotClass = !isSupported || deviceType === "desktop" ? "bg-destructive" : "bg-success";
  const currentAuthRedirect = useMemo(() => {
    if (typeof window === "undefined") return undefined;
    return `${window.location.origin}${location.pathname}${location.search}${location.hash}`;
  }, [location.hash, location.pathname, location.search]);

  if (showOnboarding) {
    return <Onboarding onComplete={completeOnboarding} />;
  }

  const ProfileContent = () => (
    <div className="space-y-5">
      <div className="flex flex-col items-center text-center">
        {/* Avatar with camera edit */}
        <div className="relative mb-3">
          <div className="w-16 h-16 rounded-[16px] gradient-primary flex items-center justify-center overflow-hidden">
            {userAvatarUrl ? (
              <img src={userAvatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <User className="w-8 h-8 text-primary-foreground" />
            )}
          </div>
          <button
            onClick={() => { openNestedProfileSheet("avatar"); haptic("click"); }}
            className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center border-2 border-background"
          >
            <Camera className="w-3 h-3 text-primary-foreground" />
          </button>
        </div>
        <div className="flex items-center gap-1.5 mb-1">
          <h3 className="font-heading text-base font-bold text-foreground">
            {profile?.display_name || user?.email?.split("@")[0] || "User"}
          </h3>
          <button onClick={() => { setTempName(profile?.display_name || ""); openNestedProfileSheet("name"); haptic("click"); }}>
            <Pencil className="w-3 h-3 text-muted-foreground hover:text-foreground" />
          </button>
        </div>

        <p className="text-xs text-muted-foreground">{user?.email}</p>
        {profile?.use_case && (
          <span className="mt-2 text-[10px] font-heading px-2.5 py-1 rounded-full bg-primary/10 text-primary">
            {profile.use_case.replace(/_/g, " ")}
          </span>
        )}
      </div>
      <Button onClick={handleSignOut} variant="outline" className="w-full font-heading gap-2">
        <LogOut className="w-4 h-4" />
        Sign Out
      </Button>
    </div>
  );

  return (
    <div className="fixed inset-0 flex flex-col bg-background">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 h-12 border-b border-border/50 glass flex-shrink-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-[8px] gradient-primary flex items-center justify-center">
            <Activity className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-foreground text-sm">TrueHaptics</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${statusDotClass}`} />
            <span className="text-[10px] text-muted-foreground font-heading flex items-center gap-1">
              {statusText}
              <StatusIcon className="w-3 h-3" />
            </span>
          </div>
          {/* Profile icon */}
          <button
            onClick={handleProfileClick}
            className="w-7 h-7 rounded-[8px] border border-border bg-card flex items-center justify-center hover:border-primary/30 transition-colors"
          >
            {user && userAvatarUrl ? (
              <img src={userAvatarUrl} alt="Profile avatar" className="w-full h-full object-cover rounded-[8px]" />
            ) : user ? (
              <span className="text-[10px] font-heading font-bold text-primary">
                {(profile?.display_name || user.email || "U")[0].toUpperCase()}
              </span>
            ) : (
              <User className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>
        </div>
      </header>

      {/* All tabs mounted — state preserved across switches */}
      <div className="flex-1 overflow-hidden relative">
        {/* Playground */}
        <div
          ref={playgroundScrollRef}
          onScroll={handleScroll}
          style={{ display: activeTab === "playground" ? "block" : "none" }}
          className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain touch-pan-y scrollbar-hide pb-16"
        >
          {visitedTabs.playground && <PlaygroundTab />}
        </div>

        {/* Editor */}
        <div
          style={{ display: activeTab === "builder" ? "block" : "none" }}
          className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain touch-pan-y scrollbar-hide pb-16"
        >
          {visitedTabs.builder && <EditorTab />}
        </div>

        {/* AI Builder */}
        <div
          style={{ display: activeTab === "ai" ? "flex" : "none" }}
          className="h-full flex-col pb-16"
        >
          <div className="px-4 pt-4 pb-1 flex-shrink-0">
            <h1 className="font-heading text-lg font-bold text-foreground inline">AI Builder</h1>
            <span className="text-sm text-muted-foreground ml-1.5">— describe what you need</span>
          </div>
          <div className="flex-1 min-h-0">
            {visitedTabs.ai && <AIBuilder onRequestLogin={() => setShowAuthDialog(true)} />}
          </div>
        </div>

        {/* Docs */}
        <div
          style={{ display: activeTab === "docs" ? "block" : "none" }}
          className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain touch-pan-y scrollbar-hide pb-16"
        >
          {visitedTabs.docs && <DocsTab />}
        </div>
      </div>

      {/* Bottom tabs */}
      <BottomTabs active={activeTab} onChange={handleTabChange} visible={tabsVisible} onDoubleTap={handleDoubleTap} />

      {/* Auth Dialog */}
      <AuthDialog open={showAuthDialog} onOpenChange={setShowAuthDialog} redirectTo={currentAuthRedirect} />

      {/* User Onboarding */}
      {user && (
        <UserOnboarding
          open={showUserOnboarding}
          onComplete={() => { setShowUserOnboarding(false); refreshProfile(); }}
          userId={user.id}
        />
      )}

      {/* Profile Sheet */}
      {isMobile ? (
        <Drawer open={showProfileSheet} onOpenChange={setShowProfileSheet}>
          <DrawerContent className="max-h-[62dvh] overflow-y-auto overscroll-contain px-6 pb-[calc(2rem+env(safe-area-inset-bottom))]">
            <DrawerHeader className="px-0">
              <DrawerTitle className="sr-only">Profile</DrawerTitle>
              <DrawerDescription className="sr-only">Manage your profile details.</DrawerDescription>
            </DrawerHeader>
            <ProfileContent />
          </DrawerContent>
        </Drawer>
      ) : (
        <Dialog open={showProfileSheet} onOpenChange={setShowProfileSheet}>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle className="sr-only">Profile</DialogTitle>
              <DialogDescription className="sr-only">Manage your profile details.</DialogDescription>
            </DialogHeader>
            <ProfileContent />
          </DialogContent>
        </Dialog>
      )}

      <Drawer open={showNameSheet} onOpenChange={setShowNameSheet}>
        <DrawerContent className="px-6 max-h-[46dvh] overflow-y-auto overscroll-contain pb-[calc(2rem+env(safe-area-inset-bottom))]">
          <DrawerHeader className="px-0 text-left">
            <DrawerTitle>Edit name</DrawerTitle>
            <DrawerDescription>Update the name shown across your profile and AI experience.</DrawerDescription>
          </DrawerHeader>
          <div className="space-y-4">
            <Input
              value={tempName}
              onChange={(e) => setTempName(e.target.value.slice(0, 20))}
              maxLength={20}
              placeholder="Enter your name"
              className="font-heading"
              autoFocus
            />
            <p className="text-[10px] text-muted-foreground">{tempName.length}/20 characters</p>
            <div className="sticky bottom-0 bg-background pt-2">
              <Button onClick={handleSaveName} disabled={savingName} className="w-full gradient-primary text-primary-foreground font-heading">
                {savingName ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {savingName ? "Saving name" : "Save Name"}
              </Button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>

      <Drawer open={showAvatarSheet} onOpenChange={setShowAvatarSheet}>
        <DrawerContent className="px-6 max-h-[88dvh] overflow-y-auto overscroll-contain pb-[calc(2rem+env(safe-area-inset-bottom))]">
          <DrawerHeader className="px-0 text-left">
            <DrawerTitle>Choose avatar</DrawerTitle>
            <DrawerDescription>Pick the profile image that should appear in your header and profile sheet.</DrawerDescription>
          </DrawerHeader>
          <div className="grid grid-cols-4 gap-3">
            {AVATAR_PRESETS.map((av) => (
              <button
                key={av.id}
                disabled={!!savingAvatarId}
                onClick={() => handleChangeAvatar(av.id)}
                className={`w-full aspect-square rounded-2xl border-2 flex items-center justify-center transition-all overflow-hidden ${av.bg} ${
                  profile?.avatar === av.id ? "border-primary ring-2 ring-primary/30 scale-105" : "border-border hover:border-primary/30"
                }`}
              >
                {savingAvatarId === av.id ? <Loader2 className="w-4 h-4 animate-spin text-foreground" /> : <img src={av.url} alt={av.label} className="w-full h-full object-cover" />}
              </button>
            ))}
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

/* ─── Playground Tab ─── */
function PlaygroundTab() {
  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h1 className="font-heading text-2xl font-bold text-foreground">Haptic Playground</h1>
        <p className="mt-1 text-xs text-muted-foreground whitespace-nowrap overflow-hidden text-ellipsis">{LIBRARY_PRESET_COUNT.toLocaleString()} patterns across {LIBRARY_CATEGORY_COUNT.toLocaleString()} categories. Tap to feel.</p>
      </div>
      <HapticPlayground />
    </div>
  );
}

/* ─── Editor Tab ─── */
function EditorTab() {
  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h1 className="font-heading text-2xl font-bold text-foreground">Pattern Editor</h1>
        <p className="mt-1 text-sm text-muted-foreground">Edit custom vibration sequences in real time.</p>
      </div>
      <PatternBuilder />
    </div>
  );
}

/* ─── Docs Tab (now includes FAQ at bottom) ─── */
function DocsTab() {
  const { trigger } = useHaptics();
  const [copied, setCopied] = useState(false);

  const quickCode = `import { trigger } from "./haptics";

// Button click
button.onclick = () => trigger("light");

// Form success
trigger("success");

// Custom pattern
navigator.vibrate([20, 30, 20, 30, 40]);`;

  const handleCopy = () => {
    navigator.clipboard.writeText(quickCode);
    trigger("success" as any);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const integrationSteps = [
    { step: "1", title: "Copy the utility", desc: "Drop haptics.ts into your project. Zero dependencies.", icon: Copy },
    { step: "2", title: "Import & trigger", desc: "Call trigger() on user interactions.", icon: Terminal },
    { step: "3", title: "Choose patterns", desc: `Pick from ${LIBRARY_PRESET_COUNT.toLocaleString()} presets or build custom.`, icon: Layers },
    { step: "4", title: "Ship it", desc: "Works on Android. Graceful fallback elsewhere.", icon: Globe },
  ];

  const features = [
    { icon: Vibrate, title: `${LIBRARY_PRESET_COUNT.toLocaleString()} Patterns`, desc: "Pre-built haptic patterns across many categories", gradient: "gradient-primary" },
    { icon: Smartphone, title: "Mobile-First", desc: "Optimized for touch with safe-area support", gradient: "gradient-accent" },
    { icon: Code2, title: "Copy & Use", desc: "One tap to copy, ready for production", gradient: "gradient-success" },
    { icon: Gauge, title: "Zero Dependencies", desc: "Native Vibration API. No bloat", gradient: "gradient-warning" },
    { icon: Palette, title: "Visual Preview", desc: "Waveforms on unsupported devices", gradient: "gradient-info" },
    { icon: Layers, title: "Pattern Editor", desc: "Design sequences with waveform preview", gradient: "gradient-primary" },
  ];

  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h1 className="font-heading text-2xl font-bold text-foreground">Documentation</h1>
        <p className="mt-1 text-sm text-muted-foreground">Integration guide, features, and code examples.</p>
      </div>

      {/* Features */}
      <h2 className="font-heading text-lg font-bold text-foreground mb-3">Features</h2>
      <div className="grid grid-cols-2 gap-3 mb-8">
        {features.map((f, i) => (
          <div key={i} onClick={() => trigger("light" as any)} className="rounded-xl border border-border p-4 bg-card active:scale-[0.97] transition-transform">
            <div className={`w-9 h-9 rounded-lg ${f.gradient} flex items-center justify-center mb-2.5`}>
              <f.icon className="w-4 h-4 text-primary-foreground" />
            </div>
            <h3 className="font-heading font-bold text-foreground text-xs">{f.title}</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground leading-snug">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Integration */}
      <h2 className="font-heading text-lg font-bold text-foreground mb-3">How to Integrate</h2>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {integrationSteps.map((step, i) => (
          <div key={i} className="rounded-xl border border-border p-4 bg-card relative">
            <div className="absolute top-3 right-3 w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
              <span className="font-heading font-bold text-primary text-[10px]">{step.step}</span>
            </div>
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center mb-2">
              <step.icon className="w-4 h-4 text-primary-foreground" />
            </div>
            <h3 className="font-heading font-bold text-foreground text-xs">{step.title}</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground leading-snug">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Quick Start */}
      <div className="rounded-xl border border-border overflow-hidden bg-card mb-6">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-secondary/30">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" />
            <span className="font-heading font-semibold text-xs text-foreground">Quick Start</span>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 h-6 px-2.5 rounded-md bg-secondary text-[10px] font-heading text-muted-foreground active:scale-[0.85] transition-transform"
          >
            {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="p-4 overflow-x-auto text-[11px] leading-relaxed">
          <code className="font-mono text-foreground/80">{quickCode}</code>
        </pre>
      </div>

      {/* Code Examples */}
      <h2 className="font-heading text-lg font-bold text-foreground mb-3">Code Examples</h2>
      <CodeExamples />

      {/* AI-Ready Prompt */}
      <AIPromptSection />

      {/* FAQ Section */}
      <div className="mt-8">
        <h2 className="font-heading text-lg font-bold text-foreground mb-3">Frequently Asked Questions</h2>
        <FAQSection />
      </div>

      {/* Footer */}
      <div className="mt-10 pt-6 border-t border-border text-center">
        <p className="text-[10px] text-muted-foreground/70 font-heading">&copy; 2026 TrueHaptics. All rights reserved.</p>
      </div>
    </div>
  );
}
