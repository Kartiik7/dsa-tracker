/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // ── Surfaces (dark background hierarchy)
        "surface-0": "#0a0a0f",
        "surface-1": "#0f0f18",
        "surface-2": "#141421",
        "surface-3": "#1c1c2e",
        "surface-4": "#252538",
        "surface-5": "#2e2e45",
        // ── Text
        "ink-0": "#f0f0f8",
        "ink-1": "#c8c8dc",
        "ink-2": "#9898b8",
        "ink-3": "#686880",
        "ink-4": "#484860",
        // ── Accent (indigo-violet)
        "accent":       "#6366f1",
        "accent-glow":  "#818cf8",
        "accent-muted": "#6366f120",
        // ── Semantic
        "success": "#22c55e",
        "warn":    "#f59e0b",
        "danger":  "#ef4444",
        "info":    "#38bdf8",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
};
