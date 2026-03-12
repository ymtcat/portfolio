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

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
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
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.8 }}
          className="inline-flex items-center gap-3 text-base md:text-2xl font-light tracking-[0.25em] text-gray-600 uppercase border-t border-b border-gray-200 py-3 px-4 md:px-6 mt-4"
        >
          {t("上場企業マーケター × AIドリブン", "Listed-company Marketer × AI-driven")}
        </motion.p>

      </div>

      {/* Main visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="relative z-10 mt-16 w-full max-w-4xl mx-auto px-6"
      >
        <div className="relative aspect-[16/9]">
          <video
            src="/cat-animation.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain"
          />
        </div>
      </motion.div>

    </section>
  );
}
