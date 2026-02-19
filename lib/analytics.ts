"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export function trackEvent(
  action: string,
  category: string,
  label?: string,
  value?: number
) {
  if (typeof window !== "undefined" && window.gtag && GA_ID) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}

export const Events = {
  CTA_CLICK: (label: string) => trackEvent("cta_click", "engagement", label),
  FORM_SUBMIT: (formName: string) =>
    trackEvent("form_submit", "leads", formName),
  WHATSAPP_CLICK: () =>
    trackEvent("whatsapp_click", "contact", "whatsapp_button"),
  LANGUAGE_CHANGE: (locale: string) =>
    trackEvent("language_change", "ui", locale),
};
