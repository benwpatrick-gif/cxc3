"use client";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header(){
  return (
    <header className="sticky top-0 z-10 border-b border-border/80 backdrop-blur bg-[rgba(11,11,12,0.86)]">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-baseline gap-2" aria-label="Site brand">
          <span className="font-bold tracking-[0.14em] text-sm">CODEXCROMA</span>
        </div>
        <nav className="hidden sm:block text-sm">
          <a className="opacity-80 hover:opacity-100" href="#statement">Artist Statement</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
