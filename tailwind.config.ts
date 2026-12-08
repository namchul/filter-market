import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#ff3b6b",
          dark: "#e02b58",
          soft: "#fff0f4",
        },
        ink: "#191f28",
        sub: "#8b95a1",
        line: "#eef0f3",
        surface: "#f7f8fa",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Pretendard",
          "Malgun Gothic",
          "맑은 고딕",
          "Noto Sans KR",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      maxWidth: {
        app: "480px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.05)",
        float: "0 -2px 12px rgba(15, 23, 42, 0.06)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.22s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
