import { clientData } from "@/data/client-info";

const BASE_URL = "https://nunofernandes.kw.pt";

export default function SchemaOrg({ locale }: { locale: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Person", "RealEstateAgent"],
    name: clientData.consultant.name,
    jobTitle: clientData.consultant.title,
    description:
      locale === "en"
        ? "Real estate consultant in Lisbon, Mafra and Torres Vedras. Property sales, purchases and investments with full support. Keller Williams."
        : locale === "fr"
        ? "Consultant immobilier à Lisbonne, Mafra et Torres Vedras. Vente, achat et investissement immobilier. Keller Williams."
        : locale === "de"
        ? "Immobilienberater in Lissabon, Mafra und Torres Vedras. Immobilienverkauf, -kauf und -investitionen. Keller Williams."
        : clientData.seo.description,
    url: `${BASE_URL}/${locale}`,
    image: `${BASE_URL}${clientData.consultant.photo}`,
    telephone: clientData.consultant.phone,
    email: clientData.consultant.email,
    worksFor: {
      "@type": "Organization",
      name: clientData.consultant.agency,
      url: "https://www.kwportugal.pt",
    },
    areaServed: clientData.coverage.regions.map((region) => ({
      "@type": "City",
      name: region,
      containedInPlace: {
        "@type": "Country",
        name: "Portugal",
      },
    })),
    knowsLanguage: ["pt", "en"],
    sameAs: [
      clientData.social.linkedin,
      clientData.social.instagram,
      clientData.social.facebook,
    ].filter((s) => s !== "#"),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
