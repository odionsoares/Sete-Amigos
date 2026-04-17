import React from 'react';
import PageLayout from '../components/PageLayout';

const Cancellation: React.FC = () => {
  return (
    <PageLayout title="Política de Cancelamento e Reembolso">
      <div className="text-gray-300 space-y-6">
        <section>
          <h2 className="text-xl font-bold text-white mb-3">1. Vigência e Irrevogabilidade</h2>
          <p>
            Conforme estipulado na Cláusula Sétima do nosso Regulamento, o contrato de adesão é celebrado em <strong>caráter irrevogável e irretratável</strong>. Não é admitido o cancelamento ou a desistência unilateral por parte do PARTICIPANTE antes do prazo de 12 (doze) meses de vigência, salvo por acordo mútuo firmado por escrito entre as partes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">2. Reembolso Garantido (Safeguard)</h2>
          <p className="mb-2">
            A ORGANIZADORA garante ao PARTICIPANTE a total segurança de seu capital investido a título de Caução de Reserva de Produto, afastando qualquer risco de perda financeira. As regras de reembolso aplicam-se estritamente sob as seguintes condições:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Prazo de Carência:</strong> Caso o PARTICIPANTE não atinja a meta de 07 (sete) indicações, e o grupo não seja completado pela própria ORGANIZADORA no prazo máximo de <strong>12 (doze) meses</strong> contados da assinatura do contrato, o PARTICIPANTE terá direito ao <strong>REEMBOLSO INTEGRAL</strong> do valor aportado.
            </li>
            <li>
              <strong>Atualização Monetária:</strong> O valor a ser reembolsado será atualizado monetariamente pelo índice oficial da Poupança acumulada durante o período, para garantir a manutenção do seu poder de compra.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">3. Forma e Condições de Pagamento do Reembolso</h2>
          <p>
            Para fins de planejamento e fluxo de caixa da ORGANIZADORA, o PARTICIPANTE concorda expressamente no ato da adesão que o reembolso estabelecido na cláusula Safeguard poderá ser realizado da seguinte forma:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
             <li>Em até <strong>12 (doze) parcelas mensais e iguais</strong>, sem a incidência de juros adicionais.</li>
             <li>O pagamento será efetuado via Transferência Bancária PIX, ou na mesma modalidade de pagamento original utilizada pelo participante no ato da adesão.</li>
          </ul>
        </section>
      </div>
    </PageLayout>
  );
};

export default Cancellation;
