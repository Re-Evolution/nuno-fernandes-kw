"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Events } from "@/lib/analytics";

const pilares = [
  { icon: "🔍", titleKey: "pilar1Title", descKey: "pilar1Desc" },
  { icon: "🔑", titleKey: "pilar2Title", descKey: "pilar2Desc" },
  { icon: "💼", titleKey: "pilar3Title", descKey: "pilar3Desc" },
] as const;

type FormData = {
  tipo_imovel: string;
  zona: string;
  orcamento: string;
  finalidade: string;
  nome: string;
  telefone: string;
  email: string;
  rgpd_consent: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;
type SubmitState = "idle" | "loading" | "success" | "error";

export default function ParaCompradores() {
  const t = useTranslations("comprar");

  const [form, setForm] = useState<FormData>({
    tipo_imovel: "",
    zona: "",
    orcamento: "",
    finalidade: "",
    nome: "",
    telefone: "",
    email: "",
    rgpd_consent: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.tipo_imovel) newErrors.tipo_imovel = t("errorRequired");
    if (!form.zona.trim()) newErrors.zona = t("errorRequired");
    if (!form.orcamento) newErrors.orcamento = t("errorRequired");
    if (!form.finalidade) newErrors.finalidade = t("errorRequired");
    if (!form.nome.trim()) newErrors.nome = t("errorRequired");
    if (!form.telefone.trim()) {
      newErrors.telefone = t("errorRequired");
    } else if (form.telefone.replace(/[^\d]/g, "").length < 9) {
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
      const res = await fetch("/api/lead-comprador", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      Events.FORM_SUBMIT("lead_comprador");
      setSubmitState("success");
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
      id="comprar"
      className="py-20 lg:py-28 bg-white"
      aria-labelledby="comprar-heading"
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
            Para Compradores & Investidores
          </div>
          <h2
            id="comprar-heading"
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
              className="bg-[#F5F5F5] rounded-2xl p-6"
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="font-bold text-[#1A1A1A] text-lg mb-2">{t(titleKey)}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{t(descKey)}</p>
            </motion.div>
          ))}
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#F5F5F5] rounded-2xl p-8 lg:p-12 max-w-3xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-[#1A1A1A] mb-8 text-center">
            {t("formTitle")}
          </h3>

          {submitState === "success" ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-lg font-semibold text-[#1A1A1A]">{t("formSuccess")}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid md:grid-cols-2 gap-5">
                {/* Tipo */}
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
                    <option value="Imóvel Comercial">{t("formTipoComercial")}</option>
                  </select>
                  {errors.tipo_imovel && <p className="text-red-500 text-xs mt-1">{errors.tipo_imovel}</p>}
                </div>

                {/* Zona */}
                <div>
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
                  />
                  {errors.zona && <p className="text-red-500 text-xs mt-1">{errors.zona}</p>}
                </div>

                {/* Orçamento */}
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    {t("formOrcamento")} *
                  </label>
                  <select
                    value={form.orcamento}
                    onChange={(e) => setForm({ ...form, orcamento: e.target.value })}
                    className={inputClass("orcamento")}
                    aria-invalid={!!errors.orcamento}
                  >
                    <option value="">{t("selectPlaceholder")}</option>
                    <option value="Até €150k">{t("formOrcamento1")}</option>
                    <option value="€150k–€300k">{t("formOrcamento2")}</option>
                    <option value="€300k–€500k">{t("formOrcamento3")}</option>
                    <option value="€500k–€800k">{t("formOrcamento4")}</option>
                    <option value="Mais de €800k">{t("formOrcamento5")}</option>
                  </select>
                  {errors.orcamento && <p className="text-red-500 text-xs mt-1">{errors.orcamento}</p>}
                </div>

                {/* Finalidade */}
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    {t("formFinalidade")} *
                  </label>
                  <select
                    value={form.finalidade}
                    onChange={(e) => setForm({ ...form, finalidade: e.target.value })}
                    className={inputClass("finalidade")}
                    aria-invalid={!!errors.finalidade}
                  >
                    <option value="">{t("selectPlaceholder")}</option>
                    <option value="Habitação própria">{t("formFinalidade1")}</option>
                    <option value="Investimento / Arrendamento">{t("formFinalidade2")}</option>
                    <option value="Segunda habitação">{t("formFinalidade3")}</option>
                  </select>
                  {errors.finalidade && <p className="text-red-500 text-xs mt-1">{errors.finalidade}</p>}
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
