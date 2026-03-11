"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LanguageContext";

const navItems = [
  { href: "#top", ja: "TOP", en: "TOP" },
  { href: "#works", ja: "WORKS", en: "WORKS" },
  { href: "#contact", ja: "CONTACT", en: "CONTACT" },
];

export default function Navigation() {
  const { lang, toggleLang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 400);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "bg-white/90 backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <button
          className="flex items-center gap-2.5 hover:opacity-50 transition-opacity"
          onClick={() => handleNavClick("#top")}
        >
          <Image
            src="/icon.png"
            alt="bizneco"
            width={28}
            height={28}
            className="rounded-sm"
          />
          <span className="text-sm tracking-[0.3em] font-light">bizneco</span>
        </button>

        <div className="flex items-center gap-4">
          {/* SNS + 言語トグルピル */}
          <div className="flex items-center gap-2 bg-white/90 rounded-full px-3 py-1 shadow-sm">
            <a
              href="https://x.com/ai_niki"
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[11px] font-semibold text-blue-700 border border-blue-100 hover:bg-blue-50 transition-colors"
              aria-label="X"
            >
              X
            </a>
            <a
              href="https://note.com/ai_niki"
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[11px] font-semibold text-blue-700 border border-blue-100 hover:bg-blue-50 transition-colors"
              aria-label="note"
            >
              n
            </a>
            <button
              className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.15em] text-blue-700"
              onClick={toggleLang}
            >
              <span className={lang === "ja" ? "text-blue-700" : "text-blue-300"}>
                JA
              </span>
              <span className="text-blue-300">EN</span>
            </button>
          </div>
          <button
            className="flex flex-col gap-[5px] group"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span className="block w-6 h-[1px] bg-current transition-all" />
            <span className="block w-6 h-[1px] bg-current transition-all" />
            <span className="block w-4 h-[1px] bg-current group-hover:w-6 transition-all" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col"
          >
            <div className="px-6 md:px-12 py-5 flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <Image src="/icon.png" alt="bizneco" width={28} height={28} className="rounded-sm" />
                <span className="text-sm tracking-[0.3em] font-light">bizneco</span>
              </span>
              <button
                className="relative w-8 h-8 flex items-center justify-center"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <span className="absolute block w-6 h-[1px] bg-current rotate-45" />
                <span className="absolute block w-6 h-[1px] bg-current -rotate-45" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col items-center justify-center gap-2">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
                  className="text-4xl md:text-6xl font-light tracking-[0.15em] uppercase hover:opacity-30 transition-opacity py-3"
                  onClick={() => handleNavClick(item.href)}
                >
                  {lang === "ja" ? item.ja : item.en}
                </motion.button>
              ))}
            </nav>

            <div className="px-6 md:px-12 py-8 flex items-center justify-between">
              <button
                className="text-xs tracking-[0.2em] uppercase hover:opacity-50 transition-opacity"
                onClick={toggleLang}
              >
                {lang === "ja" ? "EN" : "JA"}
              </button>
              <span className="text-xs tracking-widest text-gray-400">
                © 2026
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
