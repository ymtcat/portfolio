"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/LanguageContext";

export default function Contact() {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.7 },
    }),
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-12 lg:px-24" ref={ref}>
      <div className="max-w-2xl mx-auto">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="section-label mb-4 text-center"
        >
          CONTACT
        </motion.p>

        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="section-title text-center mb-4"
        >
          {t("お問い合わせ", "Get in Touch")}
        </motion.h2>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-sm text-center text-gray-400 mb-14 tracking-wide"
        >
          {t(
            "お仕事のご依頼・ご質問はこちらからお気軽にどうぞ。",
            "Feel free to reach out for work inquiries or any questions."
          )}
        </motion.p>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <p className="text-sm tracking-widest uppercase text-gray-500">
              {t(
                "送信が完了しました。ありがとうございます。",
                "Message sent. Thank you!"
              )}
            </p>
          </motion.div>
        ) : (
          <motion.form
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {[
              {
                id: "name",
                label: t("お名前", "Name"),
                type: "text",
                value: form.name,
                onChange: (v: string) => setForm({ ...form, name: v }),
              },
              {
                id: "email",
                label: t("メールアドレス", "Email"),
                type: "email",
                value: form.email,
                onChange: (v: string) => setForm({ ...form, email: v }),
              },
            ].map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="block text-xs tracking-widest uppercase text-gray-400 mb-2"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  required
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="w-full border-b border-gray-200 py-3 text-sm bg-transparent outline-none focus:border-gray-800 transition-colors placeholder:text-gray-300"
                />
              </div>
            ))}

            <div>
              <label
                htmlFor="message"
                className="block text-xs tracking-widest uppercase text-gray-400 mb-2"
              >
                {t("メッセージ", "Message")}
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border-b border-gray-200 py-3 text-sm bg-transparent outline-none focus:border-gray-800 transition-colors resize-none placeholder:text-gray-300"
              />
            </div>

            <div className="pt-4 text-center">
              <button type="submit" className="btn-outline">
                {t("送信する", "Send Message")}
              </button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
