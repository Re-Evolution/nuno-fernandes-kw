"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Imovel } from "@/data/imoveis";
import { clientData } from "@/data/client-info";
import { Events } from "@/lib/analytics";

interface PropertyCardProps {
  imovel: Imovel;
}

const badgeColors: Record<string, string> = {
  "ARRENDAMENTO": "bg-blue-600",
  "VENDA": "bg-[#E2001A]",
  "VENDA · PREMIUM": "bg-[#1A1A1A]",
};

export default function PropertyCard({ imovel }: PropertyCardProps) {
  const t = useTranslations("imoveis");
  const waUrl = `https://wa.me/${clientData.consultant.whatsapp}?text=${imovel.whatsappText}`;

  const badgeKey = imovel.badge === "ARRENDAMENTO"
    ? "badgeArrendamento"
    : imovel.badge === "VENDA · PREMIUM"
    ? "badgePremium"
    : "badgeVenda";

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0"
        >
          <Image
            src={imovel.foto}
            alt={`${imovel.tipologia} em ${imovel.zona}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement;
              img.src = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80";
            }}
          />
        </motion.div>
        {/* Badge */}
        <div
          className={`absolute top-3 left-3 ${badgeColors[imovel.badge] || "bg-[#E2001A]"} text-white text-xs font-bold px-3 py-1 rounded-full`}
        >
          {t(badgeKey as Parameters<typeof t>[0])}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-[#1A1A1A] text-lg">{imovel.tipologia}</h3>
        </div>
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{imovel.zona}</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <div className="text-[#E2001A] font-bold text-xl">{imovel.preco}</div>
          {imovel.area && (
            <div className="flex items-center gap-1 text-gray-400 text-xs">
              <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
              <span>{imovel.area}</span>
            </div>
          )}
        </div>
        <p className="text-gray-500 text-sm mb-5 leading-relaxed line-clamp-2">
          {imovel.descricao}
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => Events.WHATSAPP_CLICK()}
          className="block w-full bg-[#1A1A1A] text-white text-center py-3 rounded-xl text-sm font-semibold hover:bg-[#E2001A] transition-colors"
          aria-label={`${t("saberMais")} - ${imovel.tipologia} em ${imovel.zona}`}
        >
          {t("saberMais")}
        </a>
      </div>
    </motion.article>
  );
}
