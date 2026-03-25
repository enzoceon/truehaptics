import { memo } from "react";
import { Vibrate, Wrench, BookOpen, Bot } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

export type TabId = "playground" | "builder" | "docs" | "ai";

const tabs: { id: TabId; label: string; icon: typeof Vibrate }[] = [
  { id: "playground", label: "Playground", icon: Vibrate },
  { id: "builder", label: "Editor", icon: Wrench },
  { id: "ai", label: "AI Builder", icon: Bot },
  { id: "docs", label: "Docs", icon: BookOpen },
];

interface BottomTabsProps {
  active: TabId;
  onChange: (tab: TabId) => void;
  visible?: boolean;
  onDoubleTap?: (tab: TabId) => void;
}

function BottomTabsInner({ active, onChange, visible = true, onDoubleTap }: BottomTabsProps) {
  const { trigger } = useHaptics();

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-border/50 transform-gpu will-change-transform"
      style={{
        paddingBottom: "env(safe-area-inset-bottom)",
        transform: visible ? "translateY(0)" : "translateY(80px)",
        transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div className="flex items-center justify-around h-14 max-w-lg mx-auto relative">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                if (isActive && onDoubleTap) {
                  onDoubleTap(tab.id);
                } else {
                  trigger("selection" as any);
                  onChange(tab.id);
                }
              }}
              className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full relative active:scale-90 transition-transform duration-150"
            >
              {isActive && (
                <div
                  className="absolute top-0 left-2 right-2 h-[2px] rounded-full bg-primary"
                  style={{ transition: "all 0.2s ease" }}
                />
              )}
              <tab.icon
                className={`w-5 h-5 transition-colors duration-150 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              />
              <span
                className={`text-[10px] font-heading font-semibold transition-colors duration-150 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default memo(BottomTabsInner);
