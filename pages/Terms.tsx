import React from 'react';
import PageLayout from '../components/PageLayout';

const Terms: React.FC = () => {
  return (
    <PageLayout title="Termos de Uso">
      <div className="text-gray-300 space-y-6">
        <p>Última atualização: 17 de Abril de 2026</p>
        
        <section>
          <h2 className="text-xl font-bold text-white mb-3">1. Aceitação dos Termos</h2>
          <p>
            Ao acessar e utilizar a plataforma Sete Amigos, o usuário adere formalmente ao nosso programa de incentivo de vendas e concorda em cumprir e estar vinculado a estes Termos de Uso e ao respectivo Instrumento Particular de Adesão. Se você não concordar com qualquer parte destes termos, não deverá utilizar nossos serviços.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">2. Descrição do Serviço e Natureza Jurídica</h2>
          <p className="mb-4">
            O Sete Amigos opera um <strong>Programa de Incentivo de Vendas</strong>, baseado em um sistema de <strong>fomento mercantil e marketing de indicação</strong>, visando a aquisição bonificada de bens móveis (produtos premium). 
          </p>
          <p>
            Reiteramos que nossos serviços <strong>NÃO SE CONFUNDEM COM CONSÓRCIO</strong> (não estando sujeitos à Lei nº 11.795/08), tampouco se tratam de operação de instituição financeira ou valores mobiliários. Trata-se exclusivamente de um contrato de compra e venda condicional atrelado a metas de desempenho comercial.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">3. Cadastro, Adesão e Segurança</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Para participar, o usuário deve ser maior de 18 anos civis completos e fornecer informações verídicas (Nome, CPF e Endereço válidos).</li>
            <li>A adesão dá-se pelo pagamento de um valor caracterizado como <strong>Caução de Reserva de Produto</strong>, que permanecerá sob custódia da Organizadora.</li>
            <li>A segurança e o sigilo das credenciais de acesso à conta são de responsabilidade única e exclusiva do usuário.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">4. Direitos de Imagem</h2>
          <p>
            Conforme estipulado no regulamento, ao atingir a meta e receber a bonificação (produto), o participante compromete-se a ceder, de forma gratuita, seu direito de imagem e voz para uso promocional pela ORGANIZADORA.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">5. Propriedade Intelectual</h2>
          <p>
            Todo o conteúdo presente na plataforma, incluindo textos, gráficos, logos, marcas registradas e imagens, é de propriedade exclusiva do Sete Amigos ou de seus licenciadores autorizados, sendo vedada sua reprodução não autorizada.
          </p>
        </section>
      </div>
    </PageLayout>
  );
};

export default Terms;
