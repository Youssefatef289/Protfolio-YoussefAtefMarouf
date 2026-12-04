"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        mounted
          ? isDark
            ? "تفعيل الوضع النهاري"
            : "تفعيل الوضع الليلي"
          : "تبديل الوضع"
      }
      title={
        mounted ? (isDark ? "الوضع النهاري" : "الوضع الليلي") : "تبديل الوضع"
      }
      className="yt-btn flex h-11 w-11 items-center justify-center bg-card text-foreground hover:bg-brand-yellow hover:text-black"
    >
      {mounted ? (
        isDark ? (
          <Sun className="size-5" aria-hidden="true" />
        ) : (
          <Moon className="size-5" aria-hidden="true" />
        )
      ) : (
        <span className="block size-5" aria-hidden="true" />
      )}
    </button>
  );
}
