"use client";

import PatternWaves from "./PatternWaves";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function ThemedPatternWaves() {
  const { scheme } = useColorScheme();
  const isDark = scheme === "dark";

  return (
    <PatternWaves
      preset="silk"
      color={isDark ? "#a6aeb8" : "#64748b"}
      backgroundColor={isDark ? "#141518" : "#f5f4f0"}
      fade="edges"
      interactive
      cursorSize={90}
      cursorStrength={0.6}
      pattern="square"
      markSize={1.9}
      depth={0.1}
    />
  );
}
