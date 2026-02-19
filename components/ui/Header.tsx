"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@/lib/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { clientData } from "@/data/client-info";
import { Events } from "@/lib/analytics";

const navLinks = [
  { key: "sobre", href: "#sobre" },
  { key: "vender", href: "#vender" },
  { key: "comprar", href: "#comprar" },
  { key: "imoveis", href: "#imoveis" },
  { key: "contacto", href: "#contacto" },
];

export default function Header() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (anchor: string) => {
    setMobileOpen(false);
    const el = document.querySelector(anchor);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const waLink = `https://wa.me/${clientData.consultant.whatsapp}`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="Nuno Fernandes - Consultor Imobiliário"
            >
              <div className="flex flex-col leading-none">
                <span
                  className={`text-lg font-bold tracking-tight transition-colors ${
                    scrolled ? "text-[#1A1A1A]" : "text-white"
                  }`}
                >
                  Nuno Fernandes
                </span>
                <span className="text-xs font-semibold text-[#E2001A] tracking-wider uppercase">
                  Keller Williams
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map(({ key, href }) => (
                <button
                  key={key}
                  onClick={() => handleNavClick(href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:text-[#E2001A] ${
                    scrolled ? "text-[#1A1A1A]" : "text-white"
                  }`}
                >
                  {t(key as Parameters<typeof t>[0])}
                </button>
              ))}
            </nav>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-3">
              <div className={scrolled ? "" : "invert"}>
                <LanguageSwitcher />
              </div>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => Events.CTA_CLICK("header_cta")}
                className="bg-[#E2001A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#c5001a] transition-colors flex items-center gap-2"
                aria-label="Falar com o Nuno via WhatsApp"
              >
                <WhatsAppIcon />
                {t("cta")}
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled ? "text-[#1A1A1A]" : "text-white"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span className="sr-only">Menu</span>
              <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
                <span
                  className={`block h-0.5 bg-current transition-all ${
                    mobileOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current transition-all ${
                    mobileOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current transition-all ${
                    mobileOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed top-0 right-0 bottom-0 z-40 w-72 bg-white shadow-2xl lg:hidden flex flex-col"
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold text-[#1A1A1A]">Nuno Fernandes</div>
                    <div className="text-xs text-[#E2001A] font-semibold uppercase tracking-wider">
                      Keller Williams
                    </div>
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 text-gray-500 hover:text-gray-700"
                    aria-label="Close menu"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <nav className="flex-1 p-6 flex flex-col gap-2" aria-label="Mobile navigation">
                {navLinks.map(({ key, href }) => (
                  <button
                    key={key}
                    onClick={() => handleNavClick(href)}
                    className="text-left px-4 py-3 rounded-xl text-[#1A1A1A] font-medium hover:bg-gray-50 hover:text-[#E2001A] transition-colors"
                  >
                    {t(key as Parameters<typeof t>[0])}
                  </button>
                ))}
              </nav>
              <div className="p-6 flex flex-col gap-3 border-t border-gray-100">
                <LanguageSwitcher />
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => { Events.CTA_CLICK("mobile_header_cta"); setMobileOpen(false); }}
                  className="bg-[#E2001A] text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-[#c5001a] transition-colors flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon />
                  {t("cta")}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
