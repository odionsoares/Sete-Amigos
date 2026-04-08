import React from 'react';
import PageLayout from '../components/PageLayout';

const Privacy: React.FC = () => {
  return (
    <PageLayout title="Política de Privacidade">
      <p>Sua privacidade é importante para nós. É política do Sete Amigos respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site Sete Amigos.</p>
      
      <h2 className="text-2xl font-bold text-white mt-8">1. Coleta de Dados</h2>
      <p>
        Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. 
        Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">2. Uso das Informações</h2>
      <p>
        Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei ou para a prestação do serviço contratado (como transportadoras).
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">3. Cookies</h2>
      <p>
        Utilizamos cookies para melhorar sua experiência de navegação e entender como você utiliza nossa plataforma.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">4. Segurança</h2>
      <p>
        Protegemos os dados armazenados dentro de meios comercialmente aceitáveis ​​para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.
      </p>
    </PageLayout>
  );
};

export default Privacy;
