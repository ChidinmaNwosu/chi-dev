"use client";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { FaMoon } from "react-icons/fa";
import { BsSunFill } from "react-icons/bs";

export default function Toggle() {
  const { systemTheme, theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const currentTheme = theme === "system" ? systemTheme : theme;

  function toggleTheme() {
    return currentTheme === "light" ? setTheme("dark") : setTheme("light");
  }

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <span
        className="animate-pulse min-w-[28px] min-h-[28px] p-2 rounded-full"
        style={{
          backgroundColor: "var(--nav-bg)",
          border: `1px solid var(--border)`,
        }}
      ></span>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="rounded-full p-2 transition-transform duration-300"
      aria-label="Toggle Theme"
      style={{
        backgroundColor: "var(--nav-bg)",
        border: "1px solid var(--border)",
        color:
          currentTheme === "light" ? "var(--hover-text)" : "var(--hover-text)",
        transform:
          currentTheme === "light" ? "rotate(-180deg)" : "rotate(0deg)",
      }}
    >
      {currentTheme === "light" ? <BsSunFill /> : <FaMoon />}
    </button>
  );
}
