import React from 'react';
import PageLayout from '../components/PageLayout';

const Privacy: React.FC = () => {
  return (
    <PageLayout title="Política de Privacidade e LGPD">
      <div className="text-gray-300 space-y-6">
        <p>Sua privacidade e a segurança dos seus dados são fundamentais para nós. Esta política orienta como a ORGANIZADORA coleta, usa e protege suas informações, em total conformidade com a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados - LGPD).</p>
        
        <section>
          <h2 className="text-xl font-bold text-white mb-3">1. Coleta e Finalidade dos Dados</h2>
          <p>
            O PARTICIPANTE autoriza a ORGANIZADORA a coletar e processar seus dados pessoais (tais como Nome, CPF, Endereço e Dados Bancários). Esta coleta é feita com a finalidade exclusiva de:
          </p>
          <ul className="list-disc pl-6 space-y-1 mt-2">
            <li>Execução e cumprimento do contrato de adesão;</li>
            <li>Gestão do grupo de indicados;</li>
            <li>Processamento financeiro e faturamento.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">2. Retenção e Armazenamento</h2>
          <p>
            Conforme acordo de adesão, seus dados serão armazenados de forma segura pelo período de vigência contratual e pelo prazo prescricional legal subsequente de <strong>5 (cinco) anos</strong>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">3. Indicação de Terceiros e Responsabilidade</h2>
          <p className="mb-2">
            O programa depende da indicação de 7 (sete) novos amigos. O PARTICIPANTE declara e garante que, ao indicar terceiros:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Obteve o <strong>consentimento prévio e expresso</strong> destes indivíduos para compartilhar seus contatos com a ORGANIZADORA.</li>
            <li>A ORGANIZADORA está integralmente isenta de qualquer responsabilidade caso o PARTICIPANTE forneça dados de terceiros sem a devida autorização.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">4. Proteção e Compartilhamento</h2>
          <p>
            Protegemos os dados armazenados utilizando medidas técnicas e administrativas compatíveis com o mercado para evitar perdas, roubos e acessos não autorizados. É terminantemente <strong>vedado o compartilhamento</strong> de seus dados com terceiros estranhos à nossa operação logística (para envio do produto) e operação financeira (para processamento de pagamentos ou reembolsos).
          </p>
        </section>
      </div>
    </PageLayout>
  );
};

export default Privacy;
