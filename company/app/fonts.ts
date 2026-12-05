import localFont from "next/font/local";

export const notoSansMyanmar = localFont({
  src: "./fonts/NotoSansMyanmar.ttf",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["Myanmar Text", "Myanmar Sangam MN", "sans-serif"],
});

export const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  display: "swap",
  variable: "--font-pretendard",
  weight: "45 920",
  style: "normal",
  fallback: ["system-ui", "Arial", "sans-serif"],
});
