import { useEffect, useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { useHaptics } from "@/hooks/useHaptics";
import type { HapticType } from "@/lib/haptics";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  hapticType?: HapticType;
  delay?: number;
}

export default function SectionReveal({ children, className = "", hapticType = "selection", delay = 0 }: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { trigger } = useHaptics();
  const hasFired = useRef(false);

  useEffect(() => {
    if (isInView && !hasFired.current) {
      hasFired.current = true;
      trigger(hapticType);
    }
  }, [isInView, hapticType, trigger]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
