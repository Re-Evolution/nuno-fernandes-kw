"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import TestimonialCard from "@/components/ui/TestimonialCard";

// TODO: substituir por testemunhos reais — contactar clientes do Nuno

export default function Testemunhos() {
  const t = useTranslations("testemunhos");

  const testimonials = [
    {
      name: t("t1Name"),
      profile: t("t1Profile"),
      text: t("t1Text"),
    },
    {
      name: t("t2Name"),
      profile: t("t2Profile"),
      text: t("t2Text"),
    },
    {
      name: t("t3Name"),
      profile: t("t3Profile"),
      text: t("t3Text"),
    },
  ];

  return (
    <section
      className="py-20 lg:py-28 bg-[#E2001A]"
      aria-labelledby="testemunhos-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="text-white/60 text-sm font-semibold uppercase tracking-wider mb-3">
            Clientes
          </div>
          <h2
            id="testemunhos-heading"
            className="text-3xl lg:text-4xl font-bold text-white"
          >
            {t("headline")}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <TestimonialCard {...t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
