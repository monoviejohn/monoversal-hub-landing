import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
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
        // Existing tokens (preserved for /about, /faq, /blog, /privacy, /terms)
        brown: {
          DEFAULT: "#1F1710",
          card: "#2A211A",
          muted: "#3D3229",
        },
        cream: {
          DEFAULT: "#FBF7F0",
          warm: "#F5EDE0",
          dim: "#E8DFD0",
        },
        "on-cream": "#1F1710",
        "on-cream-warm": "#1F1710",
        "surface-card": "#F9F5F0",
        "on-surface-card": "#1F1710",
        "dark-brown": "#1F1710",
        "on-dark-brown": "#FBF7F0",
        "warm-brown": "#2E241A",
        "on-warm-brown": "#FBF7F0",
        "burnt-orange": {
          DEFAULT: "#F04D23",
          hover: "#DA3E14",
          tint: "#FFEDE9",
        },
        "on-burnt-orange": "#1F1710",
        "on-burnt-orange-tint": "#3C0700",
        "muted-warm-grey": "#8A7D6D",
        "muted-text": "#685C53",
        sage: {
          DEFAULT: "#7A8E7A",
          dark: "#394B3A",
          tint: "#E1F7DF",
        },
        "on-sage-tint": "#0E1F11",
        outline: {
          DEFAULT: "#D3C4B8",
          subtle: "#E6E2DB",
          dark: "#4F453C",
        },
        error: {
          DEFAULT: "#BA1A1A",
          container: "#FFEDEA",
        },
        "on-error": "#FFFFFF",
        "on-error-container": "#410002",
        success: {
          DEFAULT: "#394B3A",
          container: "#E1F7DF",
        },
        "on-success": "#FFFFFF",
        "on-success-container": "#0E1F11",
        orange: {
          DEFAULT: "#F04D23",
          dim: "#c43d1c",
          soft: "rgba(240, 77, 35, 0.15)",
        },
        assessMuted: {
          DEFAULT: "#CBBFAE",
          dark: "#8A7D6D",
        },
        brand: {
          surface: "hsl(var(--brand-surface))",
          accent: "hsl(var(--brand-accent))",
          darkDeep: "hsl(var(--brand-dark-deep))",
        },
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "section-sm": "48px",
        "section-lg": "80px",
        "page-margin": "24px",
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
        display: ["var(--font-crimson)", "Georgia", "serif"],
        headline: ["var(--font-crimson)", "Georgia", "serif"],
        body: ["var(--font-recursive)", "system-ui", "sans-serif"],
        label: ["var(--font-recursive)", "system-ui", "sans-serif"],
        sans: ["var(--font-recursive)", "system-ui", "sans-serif"],
        mono: ["var(--font-source-code)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["64px", { lineHeight: "68px", letterSpacing: "-1.5px", fontWeight: "600" }],
        "display-xl-mobile": ["32px", { lineHeight: "36px", letterSpacing: "-0.75px", fontWeight: "600" }],
        "display-lg": ["48px", { lineHeight: "52px", letterSpacing: "-1px", fontWeight: "600" }],
        "display-lg-mobile": ["30px", { lineHeight: "34px", letterSpacing: "-0.5px", fontWeight: "600" }],
        "headline-lg": ["36px", { lineHeight: "42px", letterSpacing: "-0.5px", fontWeight: "600" }],
        "headline-lg-mobile": ["26px", { lineHeight: "32px", letterSpacing: "-0.25px", fontWeight: "600" }],
        "headline-md": ["28px", { lineHeight: "34px", letterSpacing: "-0.25px", fontWeight: "600" }],
        "headline-sm": ["22px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["15px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" }],
        "label-md": ["13px", { lineHeight: "18px", letterSpacing: "0.25px", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.4px", fontWeight: "500" }],
        "mono-md": ["14px", { lineHeight: "20px", letterSpacing: "0.5px", fontWeight: "500" }],
        "mono-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.75px", fontWeight: "500" }],
      },
      transitionTimingFunction: {
        "state-change": "cubic-bezier(0.2, 0.8, 0.2, 1)",
        "surface-enter": "cubic-bezier(0.16, 1, 0.3, 1)",
        "surface-exit": "cubic-bezier(0.4, 0, 1, 1)",
        "progress-fill": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        selected: "0 0 0 2px #F04D23, 0 0 20px rgba(240, 77, 35, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
