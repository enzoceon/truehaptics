import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, ShieldCheck } from "lucide-react";
import { AuthDialog } from "@/components/AuthDialog";
import { useAdmin } from "@/hooks/useAdmin";

export default function Admin() {
  const { user, isAdmin, loading } = useAdmin();
  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    if (!loading && user && isAdmin) {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [user, isAdmin, loading, navigate]);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (user && !isAdmin) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-background px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
          <ShieldCheck className="w-8 h-8 text-destructive" />
        </div>
        <h1 className="font-heading text-xl font-bold text-foreground mb-2">Access Denied</h1>
        <p className="text-sm text-muted-foreground mb-6 max-w-xs">
          Your account doesn't have admin privileges. Contact the admin to get access.
        </p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground font-heading text-sm"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-background px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center max-w-sm"
      >
        <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-5 shadow-lg shadow-primary/20">
          <Activity className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="font-heading text-2xl font-bold text-foreground mb-2">TrueHaptics Admin</h1>
        <p className="text-sm text-muted-foreground mb-8">Sign in to manage your haptics platform</p>

        <button
          onClick={() => setAuthOpen(true)}
          className="w-full max-w-xs px-6 py-3 rounded-xl gradient-primary text-primary-foreground font-heading text-sm font-semibold active:scale-[0.97] transition-transform shadow-lg shadow-primary/20"
        >
          Sign In
        </button>

        <button
          onClick={() => navigate("/")}
          className="mt-4 text-xs text-muted-foreground font-heading hover:text-foreground transition-colors"
        >
          ← Back to app
        </button>
      </motion.div>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </div>
  );
}
