<p align="center">
  <img src="https://storage.googleapis.com/gpt-engineer-file-uploads/aYpg4x2LV3faX6ApQdwyyH7uwJs2/social-images/social-1773910337739-c58c9226-2b68-4804-b83b-c051b9be91d4.webp" alt="TrueHaptics Banner" width="100%" style="border-radius: 16px; max-width: 900px;" />
</p>

<h1 align="center">TrueHaptics</h1>

<p align="center">
  <strong>The World's Largest Tactile Vibration Pattern Library for Web, Mobile, and PWAs</strong>
</p>

<p align="center">
  <a href="https://truehaptics.lovable.app/"><img src="https://img.shields.io/badge/Live%20Demo-truehaptics.lovable.app-00C7B7?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <a href="#-preset-library"><img src="https://img.shields.io/badge/Presets-2%2C900%2B-8A2BE2?style=for-the-badge&logo=waveform&logoColor=white" alt="2,900+ Presets" /></a>
  <a href="#-categories-showcase"><img src="https://img.shields.io/badge/Categories-220%2B-FF69B4?style=for-the-badge" alt="220+ Categories" /></a>
  <a href="#-zero-dependencies"><img src="https://img.shields.io/badge/Dependencies-Zero-2ea44f?style=for-the-badge" alt="Zero Dependencies" /></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript Ready" />
</p>

<p align="center">
  <a href="https://truehaptics.lovable.app/playground"><strong>Explore Playground</strong></a> •
  <a href="https://truehaptics.lovable.app/editor"><strong>Pattern Builder</strong></a> •
  <a href="https://truehaptics.lovable.app/ai-builder"><strong>AI Haptic Studio</strong></a> •
  <a href="https://truehaptics.lovable.app/docs"><strong>Documentation</strong></a>
</p>

---

## ⚡ Overview

Digital interfaces have historically felt flat and disconnected. On touchscreens, buttons lack physical snap, form errors lack palpable resistance, and mobile web experiences feel secondary to native apps.

**TrueHaptics** bridges this sensory divide. It delivers over **2,900 precision-crafted, genuinely distinct vibration patterns across 220+ curated categories**, giving your web applications, progressive web apps (PWAs), and hybrid mobile apps authentic tactile feedback.

- **Zero Runtime Dependencies**: Powered entirely by the W3C standard Web Vibration API (`navigator.vibrate`).
- **100% Free & Open Access**: No login walls, no paywalls. Every tool, preset, and generator is completely accessible out of the box.
- **AI-Powered Studio**: Describe any tactile feeling in plain English, and the streaming AI generates and plays the vibration pattern instantly.
- **Visual Timeline Sequencer**: Craft, tune, and test custom pulse sequences with millisecond precision and real-time waveform scrubbers.
- **Universal Fallback**: Automatic physical vibration on supported mobile devices with smooth animated waveform visualizers and Web Audio simulation for desktop and iOS environments.

---

## 🚀 Key Highlights

| Feature | Description |
| :--- | :--- |
| **📳 2,900+ Distinct Presets** | Precision-engineered, deduplicated vibration patterns from 5ms micro-clicks to complex cinematic crescendo sequences. |
| **🗂️ 220+ Categories** | Comprehensive collections covering Core UI, Alerts, Retro Arcade, Combat, Music, Nature, Sci-Fi, and Biometrics. |
| **🤖 AI Haptic Studio** | Natural language prompt-to-vibration generator with real-time streaming, auto-playback, voice input, and export. |
| **🎛️ Visual Sequencer** | Drag-and-drop timeline builder with millisecond granularity, loop mode, safety clamping (10,000ms), and templates. |
| **🪶 Zero Dependencies** | Pure native TypeScript/JavaScript utility. Copy a single file into your repository and ship. |
| **📦 Multi-Framework Ready** | Drop-in snippets for Vanilla JS, React hooks (`useHaptics`), Vue, Svelte, Angular, Next.js, and Game Engines. |
| **🔄 Import & Export** | Import existing code (`navigator.vibrate([...])`), upload `.json` or `.ts` configs, and export production snippets in one click. |
| **🌐 Adaptive Fallbacks** | Seamless fallback to audio synthesis and visual waveform pulses on non-vibrating devices (Desktop, iOS Safari). |

---

## 🧭 Product Experience

TrueHaptics is designed as an all-in-one tactile design workstation:

### 1. Haptic Playground (`/playground`)
- Browse and test over 2,900 distinct presets filtered across 220+ rich categories.
- Real-time animated waveform with duration breakdown, pulse counters, and gap analysis.
- One-tap code copy: Raw vibration arrays, Vanilla JavaScript, React hooks, or JSON schema.
- Continuous loop/repeat mode with instant emergency stop (`navigator.vibrate(0)`).

### 2. Visual Pattern Builder & Studio (`/editor`)
- Interactive millisecond timeline sequencer with draggable duration nodes.
- Toggle between active vibration pulses and silent pauses.
- Built-in signature templates:
  - `Simple Tap`, `Double Tap`, `Success`, `Error`, `Heartbeat`, `Ramp Up`, `SOS (Morse Code)`, `Bounce`, `Soft Pulse`, `Incoming Call`, `Wave`, `Countdown`, `Drum Roll`.
- Bidirectional code import: Paste snippets or upload `.js`, `.ts`, `.json`, or `.txt` files to visualize and fine-tune existing patterns.

### 3. AI Haptic Generator (`/ai-builder`)
- Conversational haptic design powered by an intelligent streaming model.
- Example prompt: *"Design a futuristic plasma cannon charging up and firing three explosive bursts."*
- Auto-extracts vibration arrays, provides sensory design rationale, and automatically plays back the tactile pattern.
- Send patterns directly to the Visual Editor or download ready-to-use `.json` configs.
- Integrated voice dictation with live audio frequency visualizer.

### 4. Developer Hub & Docs (`/docs`)
- Comprehensive guides, architecture patterns, and copy-paste examples for every major framework.
- Built-in FAQ addressing battery impact, accessibility best practices, and browser capabilities.

---

## 💻 Quickstart & Code Examples

### 1. Vanilla JavaScript (Single-File Drop-in)

```javascript
// haptics.js — Zero external dependencies
export const haptics = {
  trigger(type = "light") {
    const presets = {
      light: 10,
      medium: 25,
      heavy: 60,
      success: [20, 30, 20],
      error: [60, 40, 60],
      warning: [40, 20, 40],
    };

    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      return navigator.vibrate(presets[type] || 10);
    }
    return false;
  },

  triggerCustom(pattern) {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      return navigator.vibrate(pattern);
    }
    return false;
  },

  stop() {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(0);
    }
  }
};

// Usage:
document.querySelector("#buy-button").addEventListener("click", () => {
  haptics.trigger("success");
});
```

---

### 2. React Hook (`useHaptics.ts`)

```tsx
import { useCallback, useRef } from "react";

export function useHaptics() {
  const isSupported = useRef(
    typeof navigator !== "undefined" && "vibrate" in navigator
  );

  const trigger = useCallback((type: "light" | "medium" | "heavy" | "success" | "error" = "light") => {
    if (!isSupported.current) return false;

    const patterns: Record<string, number | number[]> = {
      light: 10,
      medium: 25,
      heavy: 60,
      success: [20, 30, 20],
      error: [60, 40, 60],
    };

    return navigator.vibrate(patterns[type] || 10);
  }, []);

  const triggerCustom = useCallback((pattern: number | number[]) => {
    if (!isSupported.current) return false;
    return navigator.vibrate(pattern);
  }, []);

  const stop = useCallback(() => {
    if (!isSupported.current) return;
    navigator.vibrate(0);
  }, []);

  return { trigger, triggerCustom, stop, isSupported: isSupported.current };
}

// In your component:
export function LikeButton() {
  const { trigger } = useHaptics();

  return (
    <button
      onClick={() => {
        trigger("success");
        // Update state...
      }}
      className="btn-like"
    >
      ❤️ Like
    </button>
  );
}
```

---

### 3. Form Validation with Tactile Feedback

```tsx
import { useHaptics } from "./hooks/useHaptics";

export function LoginForm() {
  const { trigger } = useHaptics();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid()) {
      // Crisp double-shake to signal validation rejection
      trigger("error");
      showErrorToast("Please check the required fields.");
      return;
    }

    try {
      await submitCredentials();
      // Ascending double-tap confirmation
      trigger("success");
    } catch {
      trigger("warning");
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

---

### 4. Mobile Game / Canvas Loop

```javascript
class GameController {
  constructor() {
    this.canVibrate = typeof navigator !== "undefined" && "vibrate" in navigator;
  }

  onCoinCollect() {
    // Ultra-crisp high-speed pulse (12ms)
    if (this.canVibrate) navigator.vibrate(12);
  }

  onPlayerHit() {
    // Sharp impact thud with aftershock
    if (this.canVibrate) navigator.vibrate([70, 40, 30]);
  }

  onBossDefeated() {
    // Celebratory rhythmic victory flourish
    if (this.canVibrate) navigator.vibrate([30, 40, 40, 40, 60, 50, 100]);
  }
}
```

---

## 📐 Anatomy of a Haptic Pattern

The W3C Vibration API specification interprets patterns as arrays of alternating integers representing **durations in milliseconds**:

```
Pattern Schema:  [ vibrate, pause, vibrate, pause, vibrate, ... ]
```

### Visual Timing Breakdown (`[20, 40, 20, 100, 60]`)

```
Time (ms)  0ms      20ms           60ms     80ms                   180ms    240ms
Timeline   |========|--------------|========|----------------------|========|
State      [ 20ms ]      40ms      [ 20ms ]         100ms           [ 60ms ]
           (VIBRATE)    (PAUSE)    (VIBRATE)       (PAUSE)          (VIBRATE)
```

- **Index 0, 2, 4, ... (Even)**: Duration of physical motor vibration in milliseconds.
- **Index 1, 3, 5, ... (Odd)**: Duration of pause / silence between pulses in milliseconds.
- **Stop Signal**: `navigator.vibrate(0)` immediately cancels any active vibration or loop.

---

## 🗃️ Categories Showcase

TrueHaptics organizes its 2,900+ distinct presets into dedicated functional, emotional, and genre-specific categories:

| Category | Primary Use Cases | Signature Patterns | Sample Timing |
| :--- | :--- | :--- | :--- |
| **Basic & UI** | Button presses, toggles, dropdowns, list item clicks, tabs | `tap-light`, `toggle-on`, `switch`, `slider-tick` | `[10]`, `[15, 30, 15]` |
| **Alerts & System** | Confirmations, warnings, errors, validation shakes, timers | `success-chime`, `error-buzz`, `warning-pulse` | `[20, 30, 20]`, `[60, 40, 60]` |
| **Gestures** | Swipe to dismiss, long press, pull-to-refresh, drag handle | `pull-trigger`, `swipe-snap`, `pinch-lock` | `[25, 40, 35]` |
| **Gaming & Retro** | Coin collect, laser blasts, jumps, collisions, 8-bit arcade | `coin-pickup`, `laser-burst`, `powerup-ramp` | `[15, 20, 15, 20, 40]` |
| **Atmospheric** | Raindrops, thunderclaps, ocean currents, earthquakes | `rain-patters`, `thunder-rumble`, `ocean-drift` | `[8, 25, 12, 35, 18]` |
| **Sci-Fi & Cyber** | Teleportation, shields, neon matrix, plasma surge, warp drive | `shield-recharge`, `hyperdrive`, `quantum-ping` | `[10, 20, 20, 20, 40, 20, 80]` |
| **Wellness & Rhythm**| Heartbeats, breathing pacers, meditation bells, SOS | `heartbeat-calm`, `breath-in`, `sos-morse` | `[40, 100, 60, 300, 40, 100, 60]` |
| **Cinematic** | Dramatic drops, build-ups, movie transitions, crescendo | `titan-slam`, `abyssal-fall`, `supernova-rise` | `[15, 50, 30, 40, 60, 30, 120]` |

---

## 📱 Browser & Platform Support Matrix

| Platform / Browser | Physical Vibration | Visual Waveform Fallback | Audio Simulation Fallback | Notes |
| :--- | :---: | :---: | :---: | :--- |
| **Android Chrome** | ✅ **Full Support** | ✅ Available | Optional | Requires user gesture trigger (click/touch) |
| **Android Firefox** | ✅ **Full Support** | ✅ Available | Optional | Full native W3C compliance |
| **Android Edge & Opera** | ✅ **Full Support** | ✅ Available | Optional | Chromium-based native vibration |
| **Samsung Internet** | ✅ **Full Support** | ✅ Available | Optional | Standard Android hardware haptics |
| **Android PWA (Installed)** | ✅ **Full Support** | ✅ Available | Optional | Feels 100% identical to native Android apps |
| **iOS Safari (iPhone/iPad)** | ⚠️ *WebKit limitation* | ✅ **Full Support** | ✅ **Full Support** | WebKit does not expose `navigator.vibrate`; gracefully falls back to synthesized audio clicks and visual waveforms |
| **Desktop (Chrome/Edge/Firefox)** | ℹ️ *No vibration motor* | ✅ **Full Support** | ✅ **Full Support** | Renders live waveform animations and frequency audio cues for previewing |

> [!NOTE]
> Browsers require a user interaction (tap, click, keydown) before executing vibration calls to prevent unexpected background notifications. TrueHaptics handles this transparently with safe execution guards.

---

## 🛠️ Tech Stack & Architecture

- **Frontend Core**: [React 18](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/)
- **UI & Motion**: [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives), [Framer Motion](https://www.framer.com/motion/), [Lucide React](https://lucide.dev/)
- **Haptic Engine**: Native W3C Vibration API (`navigator.vibrate`), Web Audio API synthesizer
- **AI & Edge**: Supabase Edge Functions with streaming LLM proxy and structured action commands
- **Testing**: [Vitest](https://vitest.dev/) with React Testing Library

```
truehaptics/
├── public/                 # Static assets, sitemap, icons
├── src/
│   ├── components/         # UI components & studio modules
│   │   ├── AIBuilder.tsx           # Streaming natural language haptic generator
│   │   ├── HapticPlayground.tsx    # Preset soundboard & category browser
│   │   ├── PatternBuilder.tsx      # Millisecond visual timeline sequencer
│   │   ├── CodeExamples.tsx        # Multi-framework integration snippets
│   │   ├── FAQSection.tsx          # Technical FAQ & best practices
│   │   └── ui/                     # Accessible shadcn / Radix UI components
│   ├── hooks/              # Custom ergonomic hooks
│   │   ├── useHaptics.ts           # Drop-in haptics trigger hook
│   │   ├── useTheme.ts             # Theme manager (Dark/Light)
│   │   └── use-mobile.tsx          # Device viewport & touch detection
│   ├── lib/                # Haptic libraries & pattern datasets
│   │   ├── haptics.ts              # Core engine, dispatchers & category maps
│   │   ├── haptics-presets.ts      # 2,900+ deduplicated precision presets
│   │   └── utils.ts                # Tailwind class utility helpers
│   └── pages/              # Route entrypoints
│       ├── Index.tsx               # Main application container
│       ├── Admin.tsx               # Admin router
│       └── AdminDashboard.tsx      # Platform management studio
├── supabase/               # Edge functions & database migrations
└── package.json            # Package configuration
```

---

## 📦 Local Development

Follow these steps to run the TrueHaptics studio locally:

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `bun`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/enzoceon/truehaptics.git

# 2. Navigate to the project directory
cd truehaptics

# 3. Install dependencies
npm install

# 4. Start the local development server
npm run dev
```

Open your browser at `http://localhost:8080` (or the port displayed in your terminal).

### Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server with hot module replacement |
| `npm run build` | Compiles and builds production-optimized bundle in `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run test` | Runs unit test suite with Vitest |
| `npm run lint` | Runs ESLint to check code quality |

---

## 🤝 Contributing

Contributions to TrueHaptics are warmly welcomed! You can contribute by:

1. **Adding New Haptic Presets**: Create evocative vibration curves for new micro-interactions, games, or genres.
2. **Framework Adapters**: Build and submit wrappers for Flutter Web, React Native Web, Vue, Svelte, or Solid.
3. **Bug Fixes & Docs**: Improve accessibility, add code examples, or enhance documentation.

```bash
# Fork & branch:
git checkout -b feature/my-cool-presets

# Commit changes:
git commit -m "feat: add cybernetic pulse category"

# Push and open a Pull Request:
git push origin feature/my-cool-presets
```

---

## 📄 License

This project is open-source and released under the **[MIT License](LICENSE)**.

---

<p align="center">
  Crafted with care by <a href="https://github.com/enzoceon"><strong>@enzoceon</strong></a>.
  <br />
  Feel the web.
</p>
