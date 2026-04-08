import React from 'react';
import PageLayout from '../components/PageLayout';

const Cancellation: React.FC = () => {
  return (
    <PageLayout title="Política de Cancelamento">
      <h2 className="text-2xl font-bold text-white mt-8">1. Direito de Arrependimento</h2>
      <p>
        Conforme o Código de Defesa do Consumidor, o usuário tem até 7 dias após a adesão para solicitar o cancelamento com estorno integral dos valores pagos.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">2. Cancelamento após 7 dias</h2>
      <p>
        Após o prazo legal de 7 dias, o cancelamento poderá ser solicitado, porém estará sujeito a taxas administrativas de manutenção da plataforma, conforme detalhado no contrato de adesão.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">3. Grupos Incompletos</h2>
      <p>
        Se o prazo de 12 meses expirar sem a conclusão do grupo, o usuário poderá optar por:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Receber o estorno do valor pago (descontadas taxas administrativas);</li>
        <li>Utilizar o valor como crédito para compra direta de outros produtos;</li>
        <li>Renovar o prazo por mais um período determinado.</li>
      </ul>
    </PageLayout>
  );
};

export default Cancellation;
