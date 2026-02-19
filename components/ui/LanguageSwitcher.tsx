"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/lib/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Events } from "@/lib/analytics";

const localeConfig = {
  pt: { label: "PT", flag: "🇵🇹", name: "Português" },
  en: { label: "EN", flag: "🇬🇧", name: "English" },
  fr: { label: "FR", flag: "🇫🇷", name: "Français" },
  de: { label: "DE", flag: "🇩🇪", name: "Deutsch" },
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLocaleChange = (newLocale: string) => {
    Events.LANGUAGE_CHANGE(newLocale);
    router.push(pathname, { locale: newLocale });
    setOpen(false);
  };

  const current = localeConfig[locale as keyof typeof localeConfig];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
        aria-label="Select language"
        aria-expanded={open}
      >
        <span>{current.flag}</span>
        <span>{current.label}</span>
        <svg
          className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 min-w-[140px]"
          >
            {Object.entries(localeConfig).map(([loc, config]) => (
              <button
                key={loc}
                onClick={() => handleLocaleChange(loc)}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${
                  loc === locale ? "text-[#E2001A] font-medium bg-red-50" : "text-gray-700"
                }`}
              >
                <span>{config.flag}</span>
                <span>{config.name}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
