import { getTranslations } from "next-intl/server";
import { Link } from "@/lib/navigation";
import { clientData } from "@/data/client-info";

export default async function PrivacyPage() {
  const t = await getTranslations("privacy");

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
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">1. Responsável pelo Tratamento</h2>
            <p>
              O responsável pelo tratamento dos seus dados pessoais é <strong>{clientData.consultant.name}</strong>,
              consultor imobiliário da {clientData.consultant.agency}, contactável através de{" "}
              <a href={`mailto:${clientData.consultant.email}`} className="text-[#E2001A]">
                {clientData.consultant.email}
              </a>{" "}
              ou{" "}
              <a href={`tel:${clientData.consultant.phone}`} className="text-[#E2001A]">
                {clientData.consultant.phone}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">2. Dados Recolhidos</h2>
            <p>Recolhemos os seguintes dados pessoais quando preenche os nossos formulários:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Nome completo</li>
              <li>Número de telefone / WhatsApp</li>
              <li>Endereço de e-mail</li>
              <li>Informações sobre o imóvel de interesse (zona, tipo, orçamento)</li>
            </ul>
            <p className="mt-3">
              Também podemos recolher dados de navegação anonimizados através do Google Analytics 4,
              com o seu consentimento.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">3. Finalidade do Tratamento</h2>
            <p>Os seus dados pessoais são tratados exclusivamente para:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Responder ao seu pedido de avaliação ou de pesquisa de imóvel</li>
              <li>Entrar em contacto para agendar reuniões ou fornecer informações</li>
              <li>Enviar comunicações relacionadas com o pedido efetuado</li>
              <li>Analisar o desempenho do website (com consentimento — dados anonimizados)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">4. Base Legal</h2>
            <p>
              O tratamento dos seus dados baseia-se no seu consentimento expresso, dado através
              da marcação da caixa de verificação RGPD nos nossos formulários (artigo 6.º, n.º 1,
              alínea a) do RGPD).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">5. Conservação dos Dados</h2>
            <p>
              Os seus dados são conservados pelo período necessário para responder ao seu pedido
              e, no máximo, durante 2 anos a partir da data da última interação, salvo obrigação
              legal em contrário.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">6. Partilha de Dados</h2>
            <p>
              Os seus dados não são vendidos nem partilhados com terceiros para fins comerciais.
              Podemos partilhar dados com fornecedores de serviços (plataformas de agendamento,
              ferramentas de automatização) estritamente no âmbito da prestação do serviço solicitado
              e com garantias contratuais de proteção de dados.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">7. Os Seus Direitos (RGPD)</h2>
            <p>Tem o direito de, a qualquer momento:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Acesso</strong> — saber que dados temos sobre si</li>
              <li><strong>Retificação</strong> — corrigir dados incorretos</li>
              <li><strong>Apagamento</strong> — solicitar a eliminação dos seus dados</li>
              <li><strong>Portabilidade</strong> — receber os seus dados num formato legível</li>
              <li><strong>Oposição</strong> — opor-se ao tratamento dos seus dados</li>
              <li><strong>Retirada do consentimento</strong> — sem prejuízo do tratamento anterior</li>
            </ul>
            <p className="mt-3">
              Para exercer estes direitos, contacte-nos por e-mail:{" "}
              <a href={`mailto:${clientData.consultant.email}`} className="text-[#E2001A]">
                {clientData.consultant.email}
              </a>
              . Pode também apresentar reclamação à{" "}
              <a
                href="https://www.cnpd.pt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E2001A]"
              >
                CNPD — Comissão Nacional de Proteção de Dados
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">8. Cookies</h2>
            <p>
              Este website utiliza apenas cookies analíticos (Google Analytics 4) para compreender
              como os visitantes interagem com o site. Estes cookies são ativados apenas com o seu
              consentimento expresso, dado através do banner de cookies exibido na primeira visita.
              Pode revogar o consentimento a qualquer momento, limpando os dados do browser.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">9. Segurança</h2>
            <p>
              Adotamos medidas técnicas e organizacionais adequadas para proteger os seus dados
              contra acesso não autorizado, perda ou destruição.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">10. Alterações a Esta Política</h2>
            <p>
              Reservamos o direito de atualizar esta política. Qualquer alteração relevante será
              comunicada através do website.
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
