import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

interface Profile {
  display_name: string | null;
  use_case: string | null;
  experience_level: string | null;
  onboarded: boolean;
  avatar: string | null;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async (uid: string) => {
    const { data } = await supabase
      .from("profiles")
      .select("display_name, use_case, experience_level, onboarded, avatar")
      .eq("id", uid)
      .maybeSingle();
    setProfile(data as Profile | null);
  }, []);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const u = session?.user ?? null;
      setUser(u);
      if (u) {
        await fetchProfile(u.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      const u = session?.user ?? null;
      setUser(u);
      if (u) {
        await fetchProfile(u.id);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [fetchProfile]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (user) await fetchProfile(user.id);
  }, [user, fetchProfile]);

  const updateProfile = useCallback(async (patch: Partial<Profile>) => {
    if (!user) return { error: "Not authenticated" };

    const nextProfile: Profile = {
      display_name: profile?.display_name ?? null,
      use_case: profile?.use_case ?? null,
      experience_level: profile?.experience_level ?? null,
      onboarded: profile?.onboarded ?? false,
      avatar: profile?.avatar ?? null,
      ...patch,
    };

    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      display_name: nextProfile.display_name,
      use_case: nextProfile.use_case,
      experience_level: nextProfile.experience_level,
      onboarded: nextProfile.onboarded,
      avatar: nextProfile.avatar,
      updated_at: new Date().toISOString(),
    } as any);

    if (!error) setProfile(nextProfile);

    return { error: error?.message || null };
  }, [user, profile]);

  return { user, profile, loading, signOut, refreshProfile, updateProfile, needsOnboarding: user && profile && !profile.onboarded };
}
