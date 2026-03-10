"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLang();
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScrollDown = () => {
    const next = document.querySelector("#works");
    if (next) next.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-gray-100" />
        <div className="absolute left-2/4 top-0 bottom-0 w-[1px] bg-gray-100" />
        <div className="absolute left-3/4 top-0 bottom-0 w-[1px] bg-gray-100" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="section-label mb-8"
        >
          {t("クリエイティブ・ポートフォリオ", "Creative Portfolio")}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.9 }}
          className="font-light leading-none mb-6"
          style={{
            fontSize: "clamp(3rem, 10vw, 9rem)",
            letterSpacing: "0.05em",
          }}
        >
          bizneco
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3, duration: 0.8 }}
          className="text-gray-400 text-sm tracking-widest uppercase"
        >
          {t("マーケティング / AI", "Marketing / AI")}
        </motion.p>

      </div>

      {/* Main visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="relative z-10 mt-16 w-full max-w-4xl mx-auto px-6"
      >
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src="/icon.png"
            alt="bizneco icon"
            fill
            className="object-contain"
            priority
          />
        </div>
      </motion.div>

      {/* Self introduction */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 0.8 }}
        className="relative z-10 mt-6 w-full px-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8"
      >
        {[
          t("上場企業でマーケティング業務", "Marketing at a Listed Company"),
          t("副業ではバナー作成・AIツール開発", "Freelance Banner & AI Tool Creation"),
        ].map((text, i) => (
          <p key={i} className="text-sm text-gray-500 tracking-wide flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
            {text}
          </p>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.0, duration: 0.8 }}
        onClick={handleScrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 group"
      >
        <span className="section-label">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-[1px] h-10 bg-gray-300 group-hover:bg-gray-600 transition-colors"
        />
      </motion.button>
    </section>
  );
}
