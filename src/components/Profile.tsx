"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/LanguageContext";

export default function Profile() {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.7 },
    }),
  };

  return (
    <section id="profile" className="py-32 px-6 md:px-12 lg:px-24" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center">
              <p className="text-gray-300 text-xs tracking-widest uppercase">
                {t("プロフィール写真", "Profile Photo")}
              </p>
            </div>
          </motion.div>

          {/* Text */}
          <div className="flex flex-col justify-center">
            <motion.p
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="section-label mb-4"
            >
              PROFILE
            </motion.p>

            <motion.h2
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="section-title mb-8"
            >
              bizneco
            </motion.h2>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="space-y-4 text-sm text-gray-600 leading-loose"
            >
              <p>
                {t(
                  "○○在住。○○大学 ○○学部卒業。",
                  "Based in ○○. Graduated from ○○ University, Faculty of ○○."
                )}
              </p>
              <p>
                {t(
                  "20XX年よりデザイナー・クリエイターとして活動開始。書籍、広告、Webなど様々な媒体で活躍。",
                  "Started working as a designer and creator since 20XX. Active in various fields including books, advertising, and web."
                )}
              </p>
              <p>
                {t(
                  "独自のスタイルと世界観で、見る人の心に寄り添う作品を制作。",
                  "Creating works that resonate with the viewer through a unique style and worldview."
                )}
              </p>
            </motion.div>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="mt-10 flex gap-6"
            >
              {[
                { label: "Twitter / X", href: "#" },
                { label: "Instagram", href: "#" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-widest uppercase border-b border-current pb-0.5 hover:opacity-40 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
