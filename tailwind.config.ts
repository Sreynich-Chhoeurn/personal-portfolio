import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F9FCFC",
        surface: "#F1F8F8",
        card: "#FFFFFF",
        primary: "#009F90",
        accent: "#2476DF",
        foreground: "#14284B",
        muted: "#5C7294",
        border: "#E4EEF0",
        success: "#22C55E",
      },
      boxShadow: {
        soft: "0 18px 48px rgba(20, 40, 75, 0.08)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top, rgba(59, 130, 246, 0.22), transparent 28%), radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.16), transparent 24%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseLine: "pulseLine 5s ease-in-out infinite",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
