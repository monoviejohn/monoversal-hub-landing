import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        // Assessment (dark flow) tokens
        brown: {
          DEFAULT: "#1F1710",
          card: "#2A211A",
          muted: "#3D3229",
        },
        cream: {
          DEFAULT: "#F5EDE0",
          dim: "#E8DFD0",
        },
        orange: {
          DEFAULT: "#F04D23",
          dim: "#c43d1c",
          soft: "rgba(240, 77, 35, 0.15)",
        },
        assessMuted: {
          DEFAULT: "#CBBFAE",
          dark: "#8A7D6D",
        },
        // Refined brand extensions (Maxi Best Of)
        brand: {
          surface: "hsl(var(--brand-surface))",
          accent: "hsl(var(--brand-accent))",
          darkDeep: "hsl(var(--brand-dark-deep))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        card: "1rem",
        tile: "0.875rem",
        btn: "0.75rem",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        selected: "0 0 0 2px #F04D23, 0 0 20px rgba(240, 77, 35, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
