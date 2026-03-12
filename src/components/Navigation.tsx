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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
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

      </header>
    </>
  );
}
