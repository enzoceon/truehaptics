import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

const codeExamples = [
  {
    title: "Basic Usage",
    language: "typescript",
    code: `import { trigger } from "./haptics";

// On button click
button.addEventListener("click", () => {
  trigger("light");
});`,
  },
  {
    title: "React Hook",
    language: "tsx",
    code: `import { useHaptics } from "./hooks/useHaptics";

function MyButton() {
  const { trigger } = useHaptics();

  return (
    <button onClick={() => trigger("success")}>
      Confirm
    </button>
  );
}`,
  },
  {
    title: "Form Validation",
    language: "tsx",
    code: `const { trigger } = useHaptics();

const handleSubmit = (data) => {
  if (isValid(data)) {
    trigger("success");
    submitForm(data);
  } else {
    trigger("error");
    showErrors();
  }
};`,
  },
  {
    title: "Custom Pattern",
    language: "typescript",
    code: `import { triggerCustom } from "./haptics";

// Heartbeat pattern
triggerCustom([40, 100, 60, 300, 40, 100, 60]);

// Ramp-up intensity
triggerCustom([5, 30, 10, 30, 20, 30, 40, 30, 60]);`,
  },
];

export default function CodeExamples() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const { trigger } = useHaptics();

  const copyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    trigger("success");
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {codeExamples.map((example, i) => (
        <motion.div
          key={i}
          whileHover={{ y: -2 }}
          className="rounded-xl border border-border overflow-hidden bg-card"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30">
            <span className="font-heading font-semibold text-sm text-foreground">{example.title}</span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-heading">{example.language}</span>
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => copyCode(example.code, i)}
                className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
              >
                {copiedIndex === i ? (
                  <Check className="w-3.5 h-3.5 text-success" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                )}
              </motion.button>
            </div>
          </div>
          <pre className="p-4 overflow-x-auto text-xs leading-relaxed">
            <code className="font-mono text-foreground/80">{example.code}</code>
          </pre>
        </motion.div>
      ))}
    </div>
  );
}
