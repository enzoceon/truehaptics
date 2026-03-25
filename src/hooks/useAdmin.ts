import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

export function useAdmin() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const resolveAdminState = useCallback(async (sessionUser: User | null) => {
    setUser(sessionUser);

    if (!sessionUser) {
      setIsAdmin(false);
      setLoading(false);
      return;
    }

    try {
      if (sessionUser.email) {
        await supabase.rpc("sync_admin_role_from_email", {
          _user_id: sessionUser.id,
          _email: sessionUser.email,
        });
      }

      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", sessionUser.id)
        .eq("role", "admin")
        .maybeSingle();

      if (error) {
        console.error("Failed to resolve admin role", error);
        setIsAdmin(false);
      } else {
        setIsAdmin(!!data);
      }
    } catch (error) {
      console.error("Unexpected admin auth error", error);
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!mounted) return;
      await resolveAdminState(session?.user ?? null);
    });

    supabase.auth.getSession()
      .then(async ({ data: { session } }) => {
        if (!mounted) return;
        await resolveAdminState(session?.user ?? null);
      })
      .catch((error) => {
        console.error("Failed to restore admin session", error);
        if (!mounted) return;
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
      });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [resolveAdminState]);

  const signInWithGoogle = useCallback(async (redirectTo?: string) => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: redirectTo || window.location.href },
    });
    return { error: error?.message || null };
  }, []);

  const sendOtp = useCallback(async (email: string) => {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: true },
    });
    return { error: error?.message || null };
  }, []);

  const verifyOtp = useCallback(async (email: string, token: string) => {
    const { error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: "email",
    });

    if (!error) {
      const { data: { session } } = await supabase.auth.getSession();
      const sessionUser = session?.user;
      if (sessionUser?.email) {
        await supabase.rpc("sync_admin_role_from_email", {
          _user_id: sessionUser.id,
          _email: sessionUser.email,
        });
      }
    }

    return { error: error?.message || null };
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setIsAdmin(false);
  }, []);

  return { user, isAdmin, loading, signInWithGoogle, sendOtp, verifyOtp, signOut };
}
