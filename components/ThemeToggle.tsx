"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle(){
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if(!mounted) return null;

  return (
    <button
      aria-label="Toggle theme"
      className="btn"
      onClick={() => {
        const html = document.documentElement;
        html.classList.toggle("dark");
      }}
    >
      Toggle theme
    </button>
  );
}
