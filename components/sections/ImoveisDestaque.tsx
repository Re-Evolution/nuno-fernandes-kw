"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import PropertyCard from "@/components/ui/PropertyCard";
import { imoveis } from "@/data/imoveis";

type Filter = "todos" | "venda" | "arrendamento";

export default function ImoveisDestaque() {
  const t = useTranslations("imoveis");
  const [filter, setFilter] = useState<Filter>("todos");

  const filtered = imoveis.filter((i) => {
    if (filter === "todos") return true;
    if (filter === "venda") return i.badge.includes("VENDA");
    if (filter === "arrendamento") return i.badge === "ARRENDAMENTO";
    return true;
  });

  const filterBtns: { key: Filter; label: string }[] = [
    { key: "todos", label: t("filterAll") },
    { key: "venda", label: t("filterVenda") },
    { key: "arrendamento", label: t("filterArrendamento") },
  ];

  return (
    <section
      id="imoveis"
      className="py-20 lg:py-28 bg-[#F5F5F5]"
      aria-labelledby="imoveis-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="text-[#E2001A] text-sm font-semibold uppercase tracking-wider mb-3">
            Portfolio
          </div>
          <h2
            id="imoveis-heading"
            className="text-3xl lg:text-4xl font-bold text-[#1A1A1A]"
          >
            {t("headline")}
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="flex justify-center gap-3 mb-10">
          {filterBtns.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                filter === key
                  ? "bg-[#E2001A] text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
              aria-pressed={filter === key}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {filtered.map((imovel, i) => (
            <motion.div
              key={imovel.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <PropertyCard imovel={imovel} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
