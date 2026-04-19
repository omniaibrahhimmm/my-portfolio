import { Moon, Sun } from "lucide-react";
import React, { useEffect, useState } from "react";
import { cn } from "../Lib/utils";

export default function ThemeToggle() {
  const [isDarkMode, setisDarkMode] = useState(false);

  const toggleTheme = () => {
    if (isDarkMode) {
      setisDarkMode(false);
      localStorage.setItem("theme", "Light");
      // 34n lma a3ml refresh efdl mwgod

      // light mode
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setisDarkMode(true);
    }
  };
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setisDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      localStorage.setItem("theme", "light");
      setisDarkMode(false);
    }
  }, []);

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        " max-sm:hidden z-50 rounded-full transition-colors duration-300",
        "focus:outline-hidden"
      )}
    >
      {isDarkMode ? (
        <Sun className="h-6 w-6 text-yellow-300 " />
      ) : (
        <Moon className="h-6 w-6 text-blue-900 " />
      )}
    </button>
  );
}
