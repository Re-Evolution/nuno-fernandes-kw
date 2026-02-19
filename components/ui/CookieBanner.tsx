"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const t = useTranslations("cookie");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) setShow(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "accepted");
    setShow(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookie_consent", "rejected");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-[#1A1A1A] text-white shadow-2xl"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center gap-4">
            <p className="text-sm text-gray-300 flex-1">{t("message")}</p>
            <div className="flex gap-3 shrink-0">
              <button
                onClick={handleReject}
                className="px-4 py-2 text-sm border border-gray-500 rounded-lg text-gray-300 hover:border-gray-300 transition-colors"
              >
                {t("reject")}
              </button>
              <button
                onClick={handleAccept}
                className="px-4 py-2 text-sm bg-[#E2001A] text-white rounded-lg hover:bg-[#c5001a] transition-colors font-medium"
              >
                {t("accept")}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
