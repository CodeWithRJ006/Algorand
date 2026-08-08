"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onSignIn?: () => void;
  onStart?: () => void;
}

const navLinks = [
  { href: "/workspace", label: "Workspace" },
  { href: "/pricing", label: "Pricing" },
  { href: "/profile", label: "Profile" },
];

export function Navbar({ onSignIn, onStart }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        {/* Logo */}
        <Link href="/" className="transition-opacity hover:opacity-80">
          <span className="text-2xl font-bold tracking-tight text-white">
            Repo2Pitch.
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href || pathname?.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-md px-3.5 py-1.5 text-sm transition-colors ${
                  active
                    ? "text-white"
                    : "text-zinc-500 hover:text-zinc-200"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-md bg-zinc-800"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onSignIn}
            className="rounded-md px-3 py-1.5 text-sm text-zinc-500 transition hover:text-zinc-200"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={onStart}
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-zinc-200"
          >
            Start Building
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-md p-2 text-zinc-500 transition hover:text-zinc-200 md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-zinc-800 bg-black md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-md px-3 py-2 text-sm transition ${
                      active
                        ? "bg-zinc-900 text-white"
                        : "text-zinc-500 hover:bg-zinc-900/60 hover:text-zinc-200"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-2 flex gap-2 border-t border-zinc-800 pt-3">
                <button
                  type="button"
                  onClick={() => { onSignIn?.(); setMobileOpen(false); }}
                  className="flex-1 rounded-md border border-zinc-800 py-2 text-sm text-zinc-400 transition hover:bg-zinc-900"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => { onStart?.(); setMobileOpen(false); }}
                  className="flex-1 rounded-lg bg-white py-2 text-sm font-semibold text-black transition hover:bg-zinc-200"
                >
                  Start Building
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
