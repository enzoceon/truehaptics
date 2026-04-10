import { useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

interface Profile {
  display_name: string | null;
  use_case: string | null;
  experience_level: string | null;
  onboarded: boolean;
  avatar: string | null;
}

const EMPTY_PROFILE: Profile = {
  display_name: null,
  use_case: null,
  experience_level: null,
  onboarded: false,
  avatar: null,
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const initializedRef = useRef(false);

  const fetchProfile = useCallback(async (uid: string) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("display_name, use_case, experience_level, onboarded, avatar")
        .eq("id", uid)
        .maybeSingle();

      if (error) {
        console.error("Failed to fetch profile", error);
        setProfile(null);
        return;
      }

      setProfile((data as Profile | null) ?? EMPTY_PROFILE);
    } catch (error) {
      console.error("Unexpected profile fetch error", error);
      setProfile(null);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    const syncSession = async (sessionUser: User | null) => {
      if (!mounted) return;
      setUser(sessionUser);
      if (sessionUser) {
        await fetchProfile(sessionUser.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!mounted) return;
      await syncSession(session?.user ?? null);
    });

    if (!initializedRef.current) {
      initializedRef.current = true;
      supabase.auth.getSession()
        .then(({ data: { session } }) => {
          if (mounted) syncSession(session?.user ?? null);
        })
        .catch(() => {
          if (mounted) { setUser(null); setProfile(null); setLoading(false); }
        });
    }

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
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

    // Optimistically update local state first
    setProfile(nextProfile);

    try {
      const { data, error } = await supabase
        .from("profiles")
        .upsert({
          id: user.id,
          display_name: nextProfile.display_name,
          use_case: nextProfile.use_case,
          experience_level: nextProfile.experience_level,
          onboarded: nextProfile.onboarded,
          avatar: nextProfile.avatar,
          updated_at: new Date().toISOString(),
        }, { onConflict: "id" })
        .select("display_name, use_case, experience_level, onboarded, avatar")
        .single();

      if (error) {
        // Revert optimistic update
        setProfile(profile);
        return { error: error.message || null };
      }

      setProfile(data as Profile);
      return { error: null };
    } catch (error) {
      console.error("Unexpected profile update error", error);
      setProfile(profile);
      return { error: "Failed to update profile" };
    }
  }, [user, profile]);

  return { user, profile, loading, signOut, refreshProfile, updateProfile, needsOnboarding: !!user && (!profile || !profile.onboarded) };
}
