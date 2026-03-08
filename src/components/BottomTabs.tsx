import { motion, useAnimationControls } from "framer-motion";
import { Vibrate, Wrench, BookOpen, HelpCircle } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

export type TabId = "playground" | "builder" | "docs" | "faq";

const tabs: { id: TabId; label: string; icon: typeof Vibrate }[] = [
  { id: "playground", label: "Playground", icon: Vibrate },
  { id: "builder", label: "Editor", icon: Wrench },
  { id: "docs", label: "Docs", icon: BookOpen },
  { id: "faq", label: "FAQ", icon: HelpCircle },
];

interface BottomTabsProps {
  active: TabId;
  onChange: (tab: TabId) => void;
  visible?: boolean;
  onDoubleTap?: (tab: TabId) => void;
}

export default function BottomTabs({ active, onChange, visible = true, onDoubleTap }: BottomTabsProps) {
  const { trigger } = useHaptics();

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-border/50"
      data-transition-layer="bottom-tabs"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      initial={false}
      animate={{ y: visible ? 0 : 80 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center justify-around h-14 max-w-lg mx-auto relative">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.85 }}
              onClick={() => {
                if (isActive && onDoubleTap) {
                  onDoubleTap(tab.id);
                } else {
                  trigger("selection" as any);
                  onChange(tab.id);
                }
              }}
              className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full relative"
            >
              {isActive && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute top-0 left-2 right-2 h-[2px] rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  style={{ originX: 0.5 }}
                />
              )}
              <tab.icon
                className={`w-5 h-5 transition-colors duration-200 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              />
              <span
                className={`text-[10px] font-heading font-semibold transition-colors duration-200 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
