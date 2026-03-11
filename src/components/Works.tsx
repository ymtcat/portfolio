"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LanguageContext";

const categories = [
  { id: "all", ja: "ALL", en: "ALL" },
  { id: "design", ja: "デザイン", en: "DESIGN" },
  { id: "illustration", ja: "イラスト", en: "ILLUSTRATION" },
  { id: "web", ja: "WEB", en: "WEB" },
  { id: "other", ja: "その他", en: "OTHER" },
];

/*
 * 作品を追加するときは以下の形式で追加してください。
 * image がある場合は width / height に画像の実際のサイズを指定すると
 * アスペクト比が正確に表示されます（省略時は 16:9 で表示）。
 */
type Work = {
  id: number;
  category: string;
  title: string;
  titleEn: string;
  year: string;
  image: string | null;
  width: number;
  height: number;
  aspectRatio?: string;
  url: string | null;
};

const works: Work[] = [
  {
    id: 1,
    category: "web",
    title: 'AIマッチングアプリ「AI-Dating」LP',
    titleEn: 'AI Dating App "AI-Dating" LP',
    year: "2025",
    image: "/work-ai-dating.png",
    width: 1920,
    height: 1080,
    aspectRatio: "16/9",
    url: "https://ai-dating-web-lp.vercel.app/",
  },
  {
    id: 10,
    category: "other",
    title: "AIニキ｜note",
    titleEn: "AI Niki | note",
    year: "2026",
    image: "/work-note.png",
    width: 1024,
    height: 684,
    url: "https://note.com/ai_niki",
  },
  {
    id: 8,
    category: "web",
    title: "AIニキ Growth Dashboard",
    titleEn: "AI Niki Growth Dashboard",
    year: "2026",
    image: "/work-ai-niki.png",
    width: 1024,
    height: 539,
    url: "https://ai-niki-dashboard.vercel.app/",
  },
  {
    id: 9,
    category: "design",
    title: "子ども見守りGPS バナー",
    titleEn: "Child GPS Tracker Banner",
    year: "2025",
    image: "/work-gps-banner.png",
    width: 1024,
    height: 1024,
    url: null,
  },
  {
    id: 7,
    category: "design",
    title: "Work Title 02",
    titleEn: "Work Title 02",
    year: "2025",
    image: null,
    width: 1200,
    height: 1500,
    url: null,
  },
  {
    id: 3,
    category: "illustration",
    title: "Work Title 03",
    titleEn: "Work Title 03",
    year: "2025",
    image: null,
    width: 800,
    height: 600,
    url: null,
  },
  {
    id: 4,
    category: "web",
    title: "Work Title 04",
    titleEn: "Work Title 04",
    year: "2024",
    image: null,
    width: 1200,
    height: 900,
    url: null,
  },
  {
    id: 5,
    category: "design",
    title: "Work Title 05",
    titleEn: "Work Title 05",
    year: "2024",
    image: null,
    width: 1000,
    height: 1000,
    url: null,
  },
  {
    id: 6,
    category: "other",
    title: "Work Title 06",
    titleEn: "Work Title 06",
    year: "2023",
    image: null,
    width: 1600,
    height: 900,
    url: null,
  },
];

export default function Works() {
  const { t, lang } = useLang();
  const [activeCategory, setActiveCategory] = useState("all");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    activeCategory === "all"
      ? works
      : works.filter((w) => w.category === activeCategory);

  return (
    <section id="works" className="py-32 px-6 md:px-12 lg:px-24 bg-gray-50" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="section-label mb-3"
            >
              WORKS
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="section-title"
            >
              {t("WORKS", "WORKS")}
            </motion.h2>
          </div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-1.5 text-xs tracking-widest uppercase border transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-gray-900 text-white border-gray-900"
                    : "bg-transparent text-gray-500 border-gray-300 hover:border-gray-600 hover:text-gray-800"
                }`}
              >
                {lang === "ja" ? cat.ja : cat.en}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Masonry grid — 画像サイズに自動適応 */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-start">
          <AnimatePresence>
            {filtered.map((work, i) => {
              const Wrapper = work.url ? "a" : "div";
              const wrapperProps = work.url
                ? { href: work.url, target: "_blank", rel: "noopener noreferrer" }
                : {};

              return (
                <motion.div
                  key={work.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className=""
                >
                  <Wrapper
                    {...(wrapperProps as object)}
                    className="group block"
                  >
                    {/* 画像エリア — aspectRatio 指定時は固定比率、それ以外は自然サイズ */}
                    <div className="overflow-hidden mb-3 relative bg-gray-200">
                      {work.image ? (
                        work.aspectRatio ? (
                          <div
                            className="relative w-full"
                            style={{ aspectRatio: work.aspectRatio }}
                          >
                            <Image
                              src={work.image}
                              alt={work.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          </div>
                        ) : (
                          <Image
                            src={work.image}
                            alt={work.title}
                            width={work.width}
                            height={work.height}
                            className="w-full h-auto block"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        )
                      ) : (
                        <div
                          className="w-full flex items-center justify-center bg-gray-200"
                          style={{ aspectRatio: `${work.width} / ${work.height}` }}
                        >
                          <p className="text-gray-300 text-xs tracking-widest uppercase">
                            IMAGE
                          </p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                      {work.url && (
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span className="bg-white/90 text-xs tracking-widest uppercase px-4 py-2">
                            VIEW SITE ↗
                          </span>
                        </div>
                      )}
                    </div>

                    {/* テキスト */}
                    <div className="flex items-start justify-between">
                      <p className="text-sm tracking-wide">
                        {lang === "ja" ? work.title : work.titleEn}
                      </p>
                      <span className="text-xs text-gray-400 tracking-wider shrink-0 ml-2">
                        {work.year}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5 tracking-widest uppercase">
                      {lang === "ja"
                        ? categories.find((c) => c.id === work.category)?.ja
                        : categories.find((c) => c.id === work.category)?.en}
                    </p>
                  </Wrapper>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
