import { getTranslations } from "next-intl/server";
import { Link } from "@/lib/navigation";
import { clientData } from "@/data/client-info";

export default async function TermsPage() {
  const t = await getTranslations("terms");

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#E2001A] font-semibold mb-8 hover:underline"
        >
          ← {t("backHome")}
        </Link>

        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-8">{t("title")}</h1>

        <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-6">
          <p className="text-sm text-gray-500">Última atualização: 1 de janeiro de 2025</p>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">1. Identificação</h2>
            <p>
              Este website é operado por <strong>{clientData.consultant.name}</strong>,
              consultor imobiliário certificado pela {clientData.consultant.agency},
              com atuação nas regiões de {clientData.coverage.description}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">2. Objeto</h2>
            <p>
              Os presentes Termos regulam o acesso e utilização do website, bem como o
              contacto e prestação de serviços de mediação imobiliária por{" "}
              {clientData.consultant.name}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">3. Serviços Prestados</h2>
            <p>
              Os serviços de mediação imobiliária incluem, designadamente:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Avaliação e promoção de imóveis para venda ou arrendamento</li>
              <li>Pesquisa e apresentação de imóveis a potenciais compradores</li>
              <li>Apoio na negociação e acompanhamento no processo de compra/venda</li>
              <li>Informação e aconselhamento sobre o mercado imobiliário local</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">4. Informações do Website</h2>
            <p>
              As informações disponibilizadas neste website têm carácter meramente informativo.
              Os valores de imóveis apresentados são estimativas baseadas no mercado e podem estar
              sujeitos a alterações. Nenhuma informação constante neste website constitui uma
              proposta vinculativa.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">5. Formulários e Contacto</h2>
            <p>
              O preenchimento dos formulários disponíveis neste website não cria qualquer relação
              contratual. Constitui apenas uma manifestação de interesse que será seguida de contacto
              para avaliação das necessidades do utilizador.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">6. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo deste website (textos, imagens, design, marcas) é propriedade de{" "}
              {clientData.consultant.name} ou utilizado com as devidas autorizações.
              É proibida a reprodução sem autorização prévia por escrito.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">7. Limitação de Responsabilidade</h2>
            <p>
              {clientData.consultant.name} não se responsabiliza por danos decorrentes da
              utilização ou impossibilidade de utilização do website, nem pela exatidão de
              informações provenientes de fontes externas.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">8. Lei Aplicável</h2>
            <p>
              Os presentes Termos são regidos pela lei portuguesa. Para a resolução de eventuais
              litígios, é competente o tribunal da comarca de Lisboa, sem prejuízo do recurso a
              meios alternativos de resolução de conflitos.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">9. Contacto</h2>
            <p>
              Para qualquer questão relacionada com estes Termos:{" "}
              <a href={`mailto:${clientData.consultant.email}`} className="text-[#E2001A]">
                {clientData.consultant.email}
              </a>
            </p>
          </section>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-200">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#E2001A] font-semibold hover:underline"
          >
            ← {t("backHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}
