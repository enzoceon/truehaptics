import { useCallback, useRef } from "react";
import { trigger, triggerCustom, isHapticsSupported, isMobileDevice, type HapticType } from "@/lib/haptics";

export function useHaptics() {
  const supported = useRef(isHapticsSupported());
  const mobile = useRef(isMobileDevice());

  const fire = useCallback((type: HapticType = "light") => {
    return trigger(type);
  }, []);

  const fireCustom = useCallback((pattern: number | number[]) => {
    return triggerCustom(pattern);
  }, []);

  return {
    trigger: fire,
    triggerCustom: fireCustom,
    isSupported: supported.current,
    isMobile: mobile.current,
  };
}
