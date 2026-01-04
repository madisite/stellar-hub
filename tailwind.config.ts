import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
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
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // NFT Marketplace Colors
        nft: {
          bg1: "#080134",
          bg2: "#0B062D",
          accent: "#08F",
          primary: "#01C5BA",
          "primary-dark": "#018DF0",
          neutral: {
            0: "#FFF",
            10: "#E6E6EB",
            20: "#CECCD6",
            40: "#9C99AE",
            60: "#6B6785",
            80: "#393556",
            90: "#F7F7F7",
            100: "#080134",
          },
          accents: {
            blue: "#08F",
            "light-green": "#27D1AA",
            "light-blue": "#2D9CDB",
            "light-purple": "#C379F6",
            "light-yellow": "#FFD166",
            "light-pink": "#FF72D2",
            "dark-green": "#064462",
            "dark-purple": "#2D1446",
            "dark-pink": "#561857",
          },
        },
      },
      fontFamily: {
        monument: ["Monument Extended", "ui-sans-serif", "system-ui"],
        epilogue: ["Epilogue", "ui-sans-serif", "system-ui"],
      },
      backgroundImage: {
        "gradient-blue-green":
          "linear-gradient(90deg, #016DB0 1.29%, #01FFCA 99.94%)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
