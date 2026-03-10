"use client";

import { useLang } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-gray-100 px-6 md:px-12 py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm tracking-[0.3em] uppercase font-light">
          bizneco
        </p>
        <p className="text-xs text-gray-400 tracking-wider">
          © {new Date().getFullYear()} bizneco.{" "}
          {t("All rights reserved.", "All rights reserved.")}
        </p>
        <nav className="flex gap-6">
          {["Twitter / X", "Instagram"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs tracking-widest text-gray-400 hover:text-gray-800 transition-colors uppercase"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
