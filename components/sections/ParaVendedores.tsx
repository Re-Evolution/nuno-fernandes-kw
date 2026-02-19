"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Events } from "@/lib/analytics";

const pilares = [
  { icon: "🏷️", titleKey: "pilar1Title", descKey: "pilar1Desc" },
  { icon: "📸", titleKey: "pilar2Title", descKey: "pilar2Desc" },
  { icon: "✅", titleKey: "pilar3Title", descKey: "pilar3Desc" },
] as const;

type FormData = {
  zona: string;
  tipo_imovel: string;
  estado: string;
  prazo_venda: string;
  nome: string;
  telefone: string;
  email: string;
  rgpd_consent: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

type SubmitState = "idle" | "loading" | "success_quente" | "success_fria" | "error";

export default function ParaVendedores() {
  const t = useTranslations("vender");

  const [form, setForm] = useState<FormData>({
    zona: "",
    tipo_imovel: "",
    estado: "",
    prazo_venda: "",
    nome: "",
    telefone: "",
    email: "",
    rgpd_consent: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [calendarioUrl, setCalendarioUrl] = useState("");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.zona.trim()) newErrors.zona = t("errorRequired");
    if (!form.tipo_imovel) newErrors.tipo_imovel = t("errorRequired");
    if (!form.estado) newErrors.estado = t("errorRequired");
    if (!form.prazo_venda) newErrors.prazo_venda = t("errorRequired");
    if (!form.nome.trim()) newErrors.nome = t("errorRequired");
    if (!form.telefone.trim()) {
      newErrors.telefone = t("errorRequired");
    } else if (!/^[\+\d\s\-]{9,}$/.test(form.telefone.replace(/\s/g, "")) || form.telefone.replace(/[^\d]/g, "").length < 9) {
      newErrors.telefone = t("errorPhone");
    }
    if (!form.email.trim()) {
      newErrors.email = t("errorRequired");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = t("errorEmail");
    }
    if (!form.rgpd_consent) newErrors.rgpd_consent = t("errorRGPD");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitState("loading");
    try {
      const res = await fetch("/api/lead-vendedor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");
      Events.FORM_SUBMIT("lead_vendedor");
      if (data.mostrar_calendario) {
        setCalendarioUrl(data.calendario_url || "");
        setSubmitState("success_quente");
      } else {
        setSubmitState("success_fria");
      }
    } catch {
      setSubmitState("error");
    }
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border text-sm transition-colors outline-none focus:ring-2 focus:ring-[#E2001A]/30 ${
      errors[field]
        ? "border-red-400 bg-red-50"
        : "border-gray-200 bg-white focus:border-[#E2001A]"
    }`;

  return (
    <section
      id="vender"
      className="py-20 lg:py-28 bg-[#F5F5F5]"
      aria-labelledby="vender-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[#E2001A] text-sm font-semibold uppercase tracking-wider mb-3">
            Para Vendedores
          </div>
          <h2
            id="vender-heading"
            className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-4"
          >
            {t("headline")}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">{t("subtitle")}</p>
        </motion.div>

        {/* Pilares */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {pilares.map(({ icon, titleKey, descKey }, i) => (
            <motion.div
              key={titleKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="font-bold text-[#1A1A1A] text-lg mb-2">{t(titleKey)}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{t(descKey)}</p>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-xl font-bold text-[#1A1A1A] text-center mb-8">
            {t("processTitle")}
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {(["step1", "step2", "step3", "step4"] as const).map((step, i) => (
              <div key={step} className="relative flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-[#E2001A] rounded-full flex items-center justify-center text-white font-bold text-lg mb-3 shadow-lg shadow-red-200">
                  {i + 1}
                </div>
                {i < 3 && (
                  <div className="hidden lg:block absolute top-6 left-[calc(50%+24px)] right-[-50%] h-0.5 bg-gray-300" />
                )}
                <p className="text-sm font-semibold text-[#1A1A1A]">{t(step)}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Highlight box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#E2001A]/10 border-l-4 border-[#E2001A] rounded-xl p-6 mb-16"
        >
          <p className="text-[#1A1A1A] font-medium leading-relaxed">
            💡 {t("highlight")}
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg max-w-3xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-[#1A1A1A] mb-8 text-center">
            {t("formTitle")}
          </h3>

          {submitState === "success_quente" || submitState === "success_fria" ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-lg font-semibold text-[#1A1A1A] mb-2">
                {submitState === "success_quente" ? t("formSuccessCalendario") : t("formSuccessSimple")}
              </p>
              {submitState === "success_quente" && calendarioUrl && (
                <div className="mt-6">
                  <p className="text-gray-600 mb-4">{t("formScheduleTitle")}</p>
                  <a
                    href={calendarioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => Events.CTA_CLICK("calendly_booking")}
                    className="inline-block bg-[#E2001A] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#c5001a] transition-colors"
                  >
                    {t("formCalendarioBtn")}
                  </a>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid md:grid-cols-2 gap-5">
                {/* Zona */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    {t("formZona")} *
                  </label>
                  <input
                    type="text"
                    value={form.zona}
                    onChange={(e) => setForm({ ...form, zona: e.target.value })}
                    placeholder={t("formZonaPlaceholder")}
                    className={inputClass("zona")}
                    aria-invalid={!!errors.zona}
                    aria-describedby={errors.zona ? "zona-error" : undefined}
                  />
                  {errors.zona && <p id="zona-error" className="text-red-500 text-xs mt-1">{errors.zona}</p>}
                </div>

                {/* Tipo imóvel */}
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    {t("formTipo")} *
                  </label>
                  <select
                    value={form.tipo_imovel}
                    onChange={(e) => setForm({ ...form, tipo_imovel: e.target.value })}
                    className={inputClass("tipo_imovel")}
                    aria-invalid={!!errors.tipo_imovel}
                  >
                    <option value="">{t("selectPlaceholder")}</option>
                    <option value="Apartamento">{t("formTipoApartamento")}</option>
                    <option value="Moradia">{t("formTipoMoradia")}</option>
                    <option value="Terreno">{t("formTipoTerreno")}</option>
                    <option value="Escritório">{t("formTipoEscritorio")}</option>
                    <option value="Outro">{t("formTipoOutro")}</option>
                  </select>
                  {errors.tipo_imovel && <p className="text-red-500 text-xs mt-1">{errors.tipo_imovel}</p>}
                </div>

                {/* Estado */}
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    {t("formEstado")} *
                  </label>
                  <select
                    value={form.estado}
                    onChange={(e) => setForm({ ...form, estado: e.target.value })}
                    className={inputClass("estado")}
                    aria-invalid={!!errors.estado}
                  >
                    <option value="">{t("selectPlaceholder")}</option>
                    <option value="Novo/Excelente">{t("formEstadoNovo")}</option>
                    <option value="Bom estado">{t("formEstadoBom")}</option>
                    <option value="Precisa de obras">{t("formEstadoObras")}</option>
                    <option value="Ruínas">{t("formEstadoRuinas")}</option>
                  </select>
                  {errors.estado && <p className="text-red-500 text-xs mt-1">{errors.estado}</p>}
                </div>

                {/* Prazo venda */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    {t("formPrazo")} *
                  </label>
                  <select
                    value={form.prazo_venda}
                    onChange={(e) => setForm({ ...form, prazo_venda: e.target.value })}
                    className={inputClass("prazo_venda")}
                    aria-invalid={!!errors.prazo_venda}
                  >
                    <option value="">{t("selectPlaceholder")}</option>
                    <option value="lead_quente">{t("formPrazoQuente")}</option>
                    <option value="lead_morno">{t("formPrazoMorno")}</option>
                    <option value="lead_fria">{t("formPrazoFria")}</option>
                  </select>
                  {errors.prazo_venda && <p className="text-red-500 text-xs mt-1">{errors.prazo_venda}</p>}
                </div>

                {/* Nome */}
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    {t("formNome")} *
                  </label>
                  <input
                    type="text"
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                    placeholder={t("formNomePlaceholder")}
                    className={inputClass("nome")}
                    aria-invalid={!!errors.nome}
                    autoComplete="name"
                  />
                  {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome}</p>}
                </div>

                {/* Telefone */}
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    {t("formTelefone")} *
                  </label>
                  <input
                    type="tel"
                    value={form.telefone}
                    onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                    placeholder={t("formTelefonePlaceholder")}
                    className={inputClass("telefone")}
                    aria-invalid={!!errors.telefone}
                    autoComplete="tel"
                  />
                  {errors.telefone && <p className="text-red-500 text-xs mt-1">{errors.telefone}</p>}
                </div>

                {/* Email */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    {t("formEmail")} *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={t("formEmailPlaceholder")}
                    className={inputClass("email")}
                    aria-invalid={!!errors.email}
                    autoComplete="email"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* RGPD */}
                <div className="md:col-span-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.rgpd_consent}
                      onChange={(e) => setForm({ ...form, rgpd_consent: e.target.checked })}
                      className="w-5 h-5 rounded border-gray-300 text-[#E2001A] focus:ring-[#E2001A] mt-0.5 shrink-0"
                      aria-invalid={!!errors.rgpd_consent}
                    />
                    <span className="text-sm text-gray-600">{t("formRGPD")} *</span>
                  </label>
                  {errors.rgpd_consent && <p className="text-red-500 text-xs mt-1 ml-8">{errors.rgpd_consent}</p>}
                </div>
              </div>

              {submitState === "error" && (
                <p className="text-red-600 text-sm mt-4 text-center">{t("errorGeneric")}</p>
              )}

              <button
                type="submit"
                disabled={submitState === "loading"}
                className="w-full mt-6 bg-[#E2001A] text-white py-4 rounded-xl font-bold text-base hover:bg-[#c5001a] transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-red-200"
                aria-label={t("formSubmit")}
              >
                {submitState === "loading" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    A enviar...
                  </span>
                ) : t("formSubmit")}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
