import React from 'react';
import PageLayout from '../components/PageLayout';

const Regulation: React.FC = () => {
  return (
    <PageLayout title="Regulamento da Compra Colaborativa">
      <h2 className="text-2xl font-bold text-white mt-8">1. Funcionamento do Grupo</h2>
      <p>
        Cada grupo de compra colaborativa é composto por 1 (um) líder e 7 (sete) participantes indicados. 
        O produto é liberado para o líder do grupo somente após a confirmação de pagamento de todos os 7 participantes.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">2. Prazos</h2>
      <p>
        O líder tem o prazo de até 12 meses para completar seu grupo. 
        Caso o grupo não seja completado neste período, aplicam-se as regras de cancelamento e estorno previstas na cláusula 5.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">3. Produtos e Garantia</h2>
      <p>
        Todos os produtos são novos, originais e acompanham Nota Fiscal emitida em nome do participante que completou o grupo. 
        A garantia é fornecida diretamente pelo fabricante.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">4. Entrega</h2>
      <p>
        A entrega será realizada no endereço cadastrado em até 15 dias úteis após a validação da conclusão do grupo.
      </p>
    </PageLayout>
  );
};

export default Regulation;
