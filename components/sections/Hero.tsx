"use client";

import { useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { clientData } from "@/data/client-info";
import { Events } from "@/lib/analytics";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: [0.23, 1, 0.32, 1] },
  }),
};

export default function Hero() {
  const t = useTranslations("hero");
  const waLink = `https://wa.me/${clientData.consultant.whatsapp}`;

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80"
          alt="Luxury real estate in Lisbon Portugal"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-2 bg-[#E2001A]/20 border border-[#E2001A]/40 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider"
            >
              <span className="w-2 h-2 bg-[#E2001A] rounded-full animate-pulse" />
              Keller Williams
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              {t("title")}
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed"
            >
              {t("subtitle")}
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <a
                href="#vender"
                onClick={() => Events.CTA_CLICK("hero_vender")}
                className="bg-[#E2001A] text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-[#c5001a] transition-all hover:scale-105 active:scale-95 text-center shadow-lg shadow-red-900/30"
              >
                {t("ctaVender")}
              </a>
              <a
                href="#comprar"
                onClick={() => Events.CTA_CLICK("hero_comprar")}
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white hover:text-[#1A1A1A] transition-all hover:scale-105 active:scale-95 text-center"
              >
                {t("ctaComprar")}
              </a>
            </motion.div>

            {/* Badges */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-3"
            >
              <Badge icon="🏆" text={t("badge1")} />
              <Badge icon="🏠" text={t("badge2")} />
              <Badge icon="📍" text={t("badge3")} />
            </motion.div>
          </div>

          {/* Right: Photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-80 h-96">
              <Image
                src="/images/team/nuno-fernandes-icon.png"
                alt={`${clientData.consultant.name} - ${clientData.consultant.title}`}
                fill
                className="object-contain object-bottom"
                sizes="(max-width: 1024px) 0vw, 320px"
              />
              {/* Floating card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-3 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E2001A] rounded-lg flex items-center justify-center text-white font-bold text-sm">
                  KW
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1A1A1A]">Nuno Fernandes</div>
                  <div className="text-xs text-gray-500">Consultor Imobiliário</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}

function Badge({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white text-sm font-medium">
      <span>{icon}</span>
      <span>{text}</span>
    </div>
  );
}
