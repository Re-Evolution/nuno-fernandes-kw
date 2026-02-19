import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import CookieBanner from "@/components/ui/CookieBanner";
import GAScript from "@/components/ui/GAScript";
import SchemaOrg from "@/components/ui/SchemaOrg";
import { clientData } from "@/data/client-info";
import { locales } from "@/lib/i18n";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const metadataByLocale: Record<string, { title: string; description: string }> = {
  pt: {
    title: clientData.seo.title,
    description: clientData.seo.description,
  },
  en: {
    title: "Nuno Fernandes | Real Estate Consultant Keller Williams Lisbon",
    description:
      "Real estate consultant in Lisbon, Mafra and Torres Vedras. Property sales, purchases and investments with full support. Keller Williams.",
  },
  fr: {
    title: "Nuno Fernandes | Consultant Immobilier Keller Williams Lisbonne",
    description:
      "Consultant immobilier à Lisbonne, Mafra et Torres Vedras. Vente, achat et investissement immobilier avec un accompagnement complet. Keller Williams.",
  },
  de: {
    title: "Nuno Fernandes | Immobilienberater Keller Williams Lissabon",
    description:
      "Immobilienberater in Lissabon, Mafra und Torres Vedras. Immobilienverkauf, -kauf und -investitionen mit vollständiger Unterstützung. Keller Williams.",
  },
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const meta = metadataByLocale[locale] || metadataByLocale.pt;
  const baseUrl = "https://nunofernandes.kw.pt";
  const url = `${baseUrl}/${locale}`;

  const ogLocale =
    locale === "pt"
      ? "pt_PT"
      : locale === "en"
      ? "en_GB"
      : locale === "fr"
      ? "fr_FR"
      : "de_DE";

  return {
    title: meta.title,
    description: meta.description,
    keywords: clientData.seo.keywords,
    authors: [{ name: clientData.consultant.name }],
    creator: clientData.consultant.name,
    metadataBase: new URL(baseUrl),
    openGraph: {
      type: "website",
      locale: ogLocale,
      url,
      title: meta.title,
      description: meta.description,
      siteName: `${clientData.consultant.name} | ${clientData.consultant.agency}`,
      images: [
        {
          url: "/images/og-image.jpg",
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/images/og-image.jpg"],
    },
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        locales.map((l) => [l, `${baseUrl}/${l}`])
      ),
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <>
      <GAScript />
      <SchemaOrg locale={locale} />
      <NextIntlClientProvider messages={messages}>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </NextIntlClientProvider>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
