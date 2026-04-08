import React from 'react';
import PageLayout from '../components/PageLayout';

const About: React.FC = () => {
  return (
    <PageLayout title="Sobre Nós">
      <p>
        O <strong>Sete Amigos</strong> nasceu com o propósito de transformar a forma como as pessoas consomem tecnologia de ponta. 
        Acreditamos que o acesso a produtos premium não deve ser um privilégio de poucos, mas uma possibilidade real para todos através da colaboração.
      </p>
      <h2 className="text-2xl font-bold text-white mt-8">Nossa História</h2>
      <p>
        Fundada por especialistas em mercado de tecnologia e economia compartilhada, nossa plataforma utiliza um modelo de compra colaborativa estruturada que permite reduções drásticas nos preços finais, sem abrir mão da qualidade e procedência.
      </p>
      <p>
        Hoje, somos uma comunidade em crescimento, unindo pessoas com o mesmo objetivo: adquirir o melhor da tecnologia com o melhor preço do mercado.
      </p>
    </PageLayout>
  );
};

export default About;
