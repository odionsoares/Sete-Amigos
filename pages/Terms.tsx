import React from 'react';
import PageLayout from '../components/PageLayout';

const Terms: React.FC = () => {
  return (
    <PageLayout title="Termos de Uso">
      <p>Última atualização: 25 de Fevereiro de 2026</p>
      
      <h2 className="text-2xl font-bold text-white mt-8">1. Aceitação dos Termos</h2>
      <p>
        Ao acessar e utilizar a plataforma Sete Amigos, você concorda em cumprir e estar vinculado aos seguintes Termos de Uso. 
        Se você não concordar com qualquer parte destes termos, não deverá utilizar nossos serviços.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">2. Descrição do Serviço</h2>
      <p>
        O Sete Amigos é uma plataforma de compra colaborativa que facilita a aquisição de produtos eletrônicos premium com descontos através da formação de grupos de consumo.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">3. Cadastro e Segurança</h2>
      <p>
        Para participar, o usuário deve ser maior de 18 anos e fornecer informações verídicas. 
        A segurança da conta é de responsabilidade do usuário.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8">4. Propriedade Intelectual</h2>
      <p>
        Todo o conteúdo presente na plataforma, incluindo textos, gráficos, logos e imagens, é de propriedade exclusiva do Sete Amigos ou de seus licenciadores.
      </p>
    </PageLayout>
  );
};

export default Terms;
