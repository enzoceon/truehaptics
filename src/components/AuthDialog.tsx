import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Loader2, Activity, Mail, ShieldCheck } from "lucide-react";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { useAdmin } from "@/hooks/useAdmin";
import { useIsMobile } from "@/hooks/use-mobile";
import { toast } from "sonner";
import { trigger as haptic } from "@/lib/haptics";

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  redirectTo?: string;
}

const INVALID_FEEDBACK_MS = 850;
const RESEND_COOLDOWN = 60;

function OtpVerificationForm({
  email,
  onSuccess,
  onBack,
}: {
  email: string;
  onSuccess?: () => void;
  onBack: () => void;
}) {
  const { verifyOtp, sendOtp } = useAdmin();
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!isInvalid) return;
    const timeout = window.setTimeout(() => setIsInvalid(false), INVALID_FEEDBACK_MS);
    return () => window.clearTimeout(timeout);
  }, [isInvalid]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const interval = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(interval);
  }, [cooldown]);

  const showInvalidFeedback = (message: string) => {
    setErrorText(message);
    setIsInvalid(true);
    haptic("error");
    toast.error(message);
  };

  const handleVerify = async () => {
    if (otp.length < 4) return;
    setLoading(true);
    setErrorText("");
    try {
      const { error } = await verifyOtp(email, otp);
      if (error) {
        showInvalidFeedback(error);
      } else {
        haptic("success");
        toast.success("You're now logged in!");
        onSuccess?.();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || loading) return;
    setLoading(true);
    setErrorText("");
    try {
      const { error } = await sendOtp(email);
      if (error) {
        showInvalidFeedback(error);
      } else {
        setCooldown(RESEND_COOLDOWN);
        toast.success("Code resent!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-[12px] gradient-primary flex items-center justify-center mb-3">
          <Mail className="w-6 h-6 text-primary-foreground" />
        </div>
        <h3 className="font-heading text-lg font-bold text-foreground">Verify your email</h3>
        <p className="text-xs text-muted-foreground mt-1">
          Enter the code sent to <span className="font-semibold text-foreground">{email}</span>
        </p>
      </div>

      {/* Flexible OTP input - single text field that accepts 4-8 digits */}
      <div className="flex justify-center">
        <Input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={8}
          value={otp}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "").slice(0, 8);
            setOtp(val);
          }}
          onKeyDown={(e) => e.key === "Enter" && handleVerify()}
          placeholder="Code"
          className={`text-center text-xl tracking-[0.24em] font-heading font-semibold w-full max-w-[188px] h-12 rounded-xl placeholder:tracking-normal placeholder:text-sm placeholder:font-medium ${
            isInvalid ? "border-destructive ring-2 ring-destructive/30 animate-shake" : ""
          }`}
          autoFocus
          autoComplete="one-time-code"
        />
      </div>

      {errorText && <p className="text-xs text-destructive text-center">{errorText}</p>}

      <Button onClick={handleVerify} disabled={otp.length < 4 || loading} className="w-full gradient-primary text-primary-foreground font-heading">
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Verifying
          </>
        ) : (
          "Verify & Login"
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Didn't receive the code?{" "}
        {cooldown > 0 ? (
          <span className="text-muted-foreground/60">Resend in {cooldown}s</span>
        ) : (
          <button onClick={handleResend} className="text-primary font-semibold hover:underline">
            Resend
          </button>
        )}
        {" · "}
        <button onClick={onBack} className="text-primary font-semibold hover:underline">
          Go back
        </button>
      </p>
    </div>
  );
}

function AuthForm({ onSuccess, redirectTo }: { onSuccess?: () => void; redirectTo?: string }) {
  const { signInWithGoogle, sendOtp } = useAdmin();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [inlineError, setInlineError] = useState("");
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  // Detect keyboard on mobile via visualViewport
  useEffect(() => {
    if (typeof visualViewport === "undefined") return;
    const vv = visualViewport;
    const handleResize = () => {
      setKeyboardOpen(vv!.height < window.innerHeight * 0.75);
    };
    vv!.addEventListener("resize", handleResize);
    return () => vv!.removeEventListener("resize", handleResize);
  }, []);

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setInlineError("");
    haptic("click");
    const { error } = await signInWithGoogle(redirectTo);
    if (error) {
      setInlineError(error);
      toast.error(error);
      setGoogleLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setInlineError("");
    haptic("click");
    try {
      const { error } = await sendOtp(email);
      if (error) {
        setInlineError(error);
        toast.error(error);
      } else {
        haptic("success");
        setStep("otp");
      }
    } finally {
      setLoading(false);
    }
  };

  if (step === "otp") {
    return (
      <OtpVerificationForm
        email={email}
        onSuccess={() => {
          setEmail("");
          onSuccess?.();
        }}
        onBack={() => setStep("email")}
      />
    );
  }

  const showGoogle = !keyboardOpen;

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-[12px] gradient-primary flex items-center justify-center mb-3">
          <Activity className="w-6 h-6 text-primary-foreground" />
        </div>
        <h3 className="font-heading text-lg font-bold text-foreground">Welcome to TrueHaptics</h3>
        <p className="text-xs text-muted-foreground mt-1">Login or create your account</p>
      </div>

      {showGoogle && (
        <>
          <Button
            variant="outline"
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            className="w-full h-11 font-heading gap-3"
          >
            {googleLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <GoogleIcon className="w-5 h-5" />}
            Continue with Google
          </Button>

          <div className="relative">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-3 text-[10px] text-muted-foreground font-heading uppercase">
              or
            </span>
          </div>
        </>
      )}

      <form onSubmit={handleEmailSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label className="font-heading text-xs">Email</Label>
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        {inlineError && <p className="text-xs text-destructive">{inlineError}</p>}

        <Button type="submit" disabled={loading || !email} className="w-full gradient-primary text-primary-foreground font-heading">
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending code
            </>
          ) : (
            "Send Login Code"
          )}
        </Button>
      </form>

      {!keyboardOpen && (
        <p className="text-center text-[10px] text-muted-foreground/60">
          We'll send you an OTP to verify your email
        </p>
      )}
    </div>
  );
}

export function AuthDialog({ open, onOpenChange, redirectTo }: AuthDialogProps) {
  const isMobile = useIsMobile();
  const handleSuccess = () => onOpenChange(false);

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="px-6 pb-8">
          <DrawerHeader className="text-left px-0">
            <DrawerTitle className="sr-only">Login</DrawerTitle>
            <DrawerDescription className="sr-only">Sign in with Google or email OTP.</DrawerDescription>
          </DrawerHeader>
          <AuthForm onSuccess={handleSuccess} redirectTo={redirectTo} />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="sr-only">Login</DialogTitle>
          <DialogDescription className="sr-only">Sign in with Google or email OTP.</DialogDescription>
        </DialogHeader>
        <AuthForm onSuccess={handleSuccess} redirectTo={redirectTo} />
      </DialogContent>
    </Dialog>
  );
}
