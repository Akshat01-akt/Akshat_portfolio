"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon-lg"
      aria-label="Switch between dark and light theme"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
    >
      {/* CSS picks the icon, so server and client markup always match. */}
      <Sun className="size-5 scale-0 rotate-90 transition-transform duration-500 dark:scale-100 dark:rotate-0" />
      <Moon className="absolute size-5 transition-transform duration-500 dark:scale-0 dark:-rotate-90" />
    </Button>
  );
}
