import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, ArrowRight, ArrowLeft, User, Briefcase, BarChart3, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useIsMobile } from "@/hooks/use-mobile";
import { trigger as haptic } from "@/lib/haptics";
import { toast } from "sonner";

interface UserOnboardingProps {
  open: boolean;
  onComplete: () => void;
  userId: string;
}

const USE_CASES = [
  { value: "mobile_app", label: "Mobile App Dev", icon: "📱" },
  { value: "web_app", label: "Web App Dev", icon: "🌐" },
  { value: "game_dev", label: "Game Development", icon: "🎮" },
  { value: "accessibility", label: "Accessibility", icon: "♿" },
  { value: "ux_design", label: "UX/UI Design", icon: "🎨" },
  { value: "exploring", label: "Just Exploring", icon: "🔍" },
];

const EXPERIENCE_LEVELS = [
  { value: "beginner", label: "Beginner", desc: "New to haptics" },
  { value: "intermediate", label: "Intermediate", desc: "Some experience" },
  { value: "advanced", label: "Advanced", desc: "Built haptic UIs before" },
];

function OnboardingContent({ onComplete, userId }: { onComplete: () => void; userId: string }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [useCase, setUseCase] = useState("");
  const [experience, setExperience] = useState("");
  const [saving, setSaving] = useState(false);

  const handleFinish = async () => {
    setSaving(true);
    haptic("click");
    const { error } = await supabase.from("profiles").upsert({
      id: userId,
      display_name: name || null,
      use_case: useCase || null,
      experience_level: experience || null,
      onboarded: true,
      updated_at: new Date().toISOString(),
    } as any);

    if (error) {
      toast.error("Failed to save profile");
      console.error(error);
    } else {
      haptic("success");
      toast.success("Welcome aboard! 🎉");
    }
    setSaving(false);
    onComplete();
  };

  const slides = [
    // Step 0: Name
    <div key="name" className="space-y-5">
      <div className="flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-[14px] gradient-primary flex items-center justify-center mb-3">
          <User className="w-7 h-7 text-primary-foreground" />
        </div>
        <h3 className="font-heading text-lg font-bold text-foreground">What's your name?</h3>
        <p className="text-xs text-muted-foreground mt-1">This helps personalize your experience</p>
      </div>
      <Input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="text-center font-heading text-base"
        autoFocus
      />
    </div>,

    // Step 1: Use case
    <div key="usecase" className="space-y-5">
      <div className="flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-[14px] gradient-accent flex items-center justify-center mb-3">
          <Briefcase className="w-7 h-7 text-accent-foreground" />
        </div>
        <h3 className="font-heading text-lg font-bold text-foreground">How will you use haptics?</h3>
        <p className="text-xs text-muted-foreground mt-1">Select your primary use case</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {USE_CASES.map((uc) => (
          <button
            key={uc.value}
            onClick={() => { setUseCase(uc.value); haptic("selection"); }}
            className={`flex items-center gap-2 p-3 rounded-xl border text-left transition-all ${
              useCase === uc.value
                ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                : "border-border bg-card hover:border-primary/30"
            }`}
          >
            <span className="text-lg">{uc.icon}</span>
            <span className="font-heading font-semibold text-xs text-foreground">{uc.label}</span>
          </button>
        ))}
      </div>
    </div>,

    // Step 2: Experience
    <div key="experience" className="space-y-5">
      <div className="flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-[14px] gradient-success flex items-center justify-center mb-3">
          <BarChart3 className="w-7 h-7 text-primary-foreground" />
        </div>
        <h3 className="font-heading text-lg font-bold text-foreground">Your experience level?</h3>
        <p className="text-xs text-muted-foreground mt-1">We'll tailor the AI suggestions for you</p>
      </div>
      <div className="space-y-2">
        {EXPERIENCE_LEVELS.map((lvl) => (
          <button
            key={lvl.value}
            onClick={() => { setExperience(lvl.value); haptic("selection"); }}
            className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
              experience === lvl.value
                ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                : "border-border bg-card hover:border-primary/30"
            }`}
          >
            <div className="text-left">
              <p className="font-heading font-semibold text-sm text-foreground">{lvl.label}</p>
              <p className="text-[10px] text-muted-foreground">{lvl.desc}</p>
            </div>
            {experience === lvl.value && <Check className="w-4 h-4 text-primary" />}
          </button>
        ))}
      </div>
    </div>,
  ];

  const totalSteps = slides.length;
  const isLast = step === totalSteps - 1;

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="flex items-center gap-1.5 justify-center">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all ${
              i <= step ? "w-8 bg-primary" : "w-4 bg-border"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.2 }}
        >
          {slides[step]}
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-2">
        {step > 0 && (
          <Button variant="outline" onClick={() => { setStep(s => s - 1); haptic("click"); }} className="flex-1 font-heading">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        )}
        <Button
          onClick={() => {
            haptic("click");
            if (isLast) handleFinish();
            else setStep(s => s + 1);
          }}
          disabled={saving}
          className={`flex-1 gradient-primary text-primary-foreground font-heading ${step === 0 ? "" : ""}`}
        >
          {saving ? (
            <span className="flex items-center gap-2"><Activity className="w-4 h-4 animate-spin" /> Saving...</span>
          ) : isLast ? (
            <span className="flex items-center gap-1">Get Started <Check className="w-4 h-4" /></span>
          ) : (
            <span className="flex items-center gap-1">Next <ArrowRight className="w-4 h-4" /></span>
          )}
        </Button>
      </div>

      <button onClick={onComplete} className="block mx-auto text-[10px] text-muted-foreground/60 font-heading hover:text-muted-foreground">
        Skip for now
      </button>
    </div>
  );
}

export function UserOnboarding({ open, onComplete, userId }: UserOnboardingProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={(o) => !o && onComplete()}>
        <DrawerContent className="px-6 pb-8">
          <DrawerHeader className="px-0">
            <DrawerTitle className="sr-only">Welcome</DrawerTitle>
          </DrawerHeader>
          <OnboardingContent onComplete={onComplete} userId={userId} />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onComplete()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="sr-only">Welcome</DialogTitle>
        </DialogHeader>
        <OnboardingContent onComplete={onComplete} userId={userId} />
      </DialogContent>
    </Dialog>
  );
}
