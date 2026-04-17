import { Product, FaqItem, Step } from './types';

export const EXTERNAL_SYSTEM_URL = "https://escritorio.seteamigos.com.br/login";

// Imagens de demonstração para produtos eletrônicos
const IPHONE_IMAGE = "https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&auto=format&fit=crop";
const TV_IMAGE = "https://images.unsplash.com/photo-1593784653056-14341561059f?q=80&w=800&auto=format&fit=crop";
const ALEXA_IMAGE = "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?q=80&w=800&auto=format&fit=crop";
const PS5_IMAGE = "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=800&auto=format&fit=crop";

export const CATEGORIES = [
  'Smartphones',
  'Games & Consoles',
  'TV & Áudio',
  'Casa Inteligente',
  'Eletro & Climatização',
  'Mobilidade Urbana',
  'Informática'
];

export const PRODUCTS: Product[] = [
  // iPhone 16 Pro Max
  {
    id: '16pm-256',
    name: 'iPhone 16 Pro Max – 256GB',
    category: 'Smartphones',
    marketPrice: 10499,
    ourPrice: 2999.90,
    image: "https://i.imgur.com/1SlAYIe.jpeg",
    features: ['Tela de 6.9"', 'Titânio Grau 5', 'Zoom Óptico de 5x']
  },

  // iPhone 16 Pro
  {
    id: '16p-256',
    name: 'iPhone 16 Pro – 256GB',
    category: 'Smartphones',
    marketPrice: 9299,
    ourPrice: 2699.90,
    image: "https://i.imgur.com/uARltwR.jpeg",
    features: ['Chip A18 Pro', 'Câmera Ultra-angular 48MP', 'Botão de Ação']
  },

  // iPhone 16
  {
    id: '16-128',
    name: 'iPhone 16 – 128GB',
    category: 'Smartphones',
    marketPrice: 4700,
    ourPrice: 1499.90,
    image: "https://i.imgur.com/YYlkD5b.jpeg",
    features: ['Controle de Câmera', 'Chip A18', 'Apple Intelligence']
  },

  // iPhone 15 Pro Max
  {
    id: '15pm-256',
    name: 'iPhone 15 Pro Max – 256GB',
    category: 'Smartphones',
    marketPrice: 8299,
    ourPrice: 2399.90,
    image: "https://i.imgur.com/3fIABjP.png",
    features: ['Titânio Aeroespacial', 'Chip A17 Pro', 'USB-C de Alta Velocidade']
  },

  // iPhone 15
  {
    id: '15-128',
    name: 'iPhone 15 – 128GB',
    category: 'Smartphones',
    marketPrice: 4200,
    ourPrice: 1299.90,
    image: "https://i.imgur.com/STeP1Ye.jpeg",
    features: ['Dynamic Island', 'Câmera de 48MP', 'USB-C']
  },
  {
    id: '15-256',
    name: 'iPhone 15 – 256GB',
    category: 'Smartphones',
    marketPrice: 5200,
    ourPrice: 1499.90,
    image: "https://i.imgur.com/lDJrQxi.jpeg",
    features: ['Dynamic Island', 'Câmera de 48MP', 'Mais Armazenamento']
  },
  {
    id: '17pm-256',
    name: 'iPhone 17 Pro Max – 256GB',
    category: 'Smartphones',
    marketPrice: 10500,
    ourPrice: 2999.90,
    image: "https://i.imgur.com/PqCDl7c.png",
    features: ['Próxima Geração Pro', 'Titanium Design', 'Zoom Óptico Avançado']
  },

  // Samsung Galaxy S26
  {
    id: 's26u-512',
    name: 'Galaxy S26 Ultra – 512GB',
    category: 'Smartphones',
    marketPrice: 10349.90,
    ourPrice: 2999.90,
    image: "https://i.imgur.com/zVUwicY.png",
    features: ['Galaxy AI Avançado', 'Câmera de 200MP', 'Snapdragon 8 Gen 4']
  },
  {
    id: 's26-256',
    name: 'Galaxy S26 – 256GB',
    category: 'Smartphones',
    marketPrice: 6749.00,
    ourPrice: 1999.90,
    image: "https://i.imgur.com/FI5qMFv.png",
    features: ['Galaxy AI', 'Design Premium', 'Bateria de Longa Duração']
  },

  // Samsung Galaxy S25
  {
    id: 's25u-512',
    name: 'Galaxy S25 Ultra – 512GB',
    category: 'Smartphones',
    marketPrice: 10449.90,
    ourPrice: 2499.90,
    image: "https://i.imgur.com/J35f0eb.jpeg",
    features: ['S Pen Integrada', 'Zoom Óptico 5x', 'Snapdragon 8 Gen 3']
  },
  {
    id: 's25-256',
    name: 'Galaxy S25 – 256GB',
    category: 'Smartphones',
    marketPrice: 5699.90,
    ourPrice: 1499.90,
    image: "https://i.imgur.com/i2KHqwN.jpeg",
    features: ['Nightography', 'Tela Dynamic AMOLED 2X', 'Carregamento Super Rápido']
  },

  {
    id: '5',
    name: 'Alexa Echo Pop',
    category: 'Casa Inteligente',
    marketPrice: 379,
    ourPrice: 99,
    image: "https://i.imgur.com/0MsJ7Rv.jpeg",
    features: ['Som Compacto', 'Alexa Integrada', 'Design Moderno']
  },
  {
    id: '6',
    name: 'PlayStation 5',
    category: 'Games & Consoles',
    marketPrice: 3900,
    ourPrice: 1299,
    image: "https://i.imgur.com/1FMJyGM.png",
    features: ['4K 120Hz', 'SSD Ultraveloz', 'Feedback Háptico']
  },
  {
    id: '7',
    name: 'Smart TV TCL 65” QLED 4K',
    category: 'TV & Áudio',
    marketPrice: 3229,
    ourPrice: 999,
    image: "https://i.imgur.com/6wungip.jpeg",
    features: ['Tecnologia QLED', 'Google TV', 'Dolby Vision & Atmos']
  }
];

export const STEPS: Step[] = [
  {
    id: 1,
    title: "Escolha seu Produto",
    description: "Navegue pela nossa vitrine e selecione o eletrônico que você deseja adquirir com desconto exclusivo.",
    icon: "ShoppingBag"
  },
  {
    id: 2,
    title: "Pague o Valor Promocional",
    description: "Realize o pagamento do valor reduzido (até 50% off) para garantir sua posição no sistema.",
    icon: "CreditCard"
  },
  {
    id: 3,
    title: "Forme seu Grupo",
    description: "Convide 7 amigos para participarem. O poder da compra coletiva é o que viabiliza o desconto.",
    icon: "Users"
  },
  {
    id: 4,
    title: "Produto Liberado",
    description: "Assim que seu grupo estiver completo, seu produto é liberado para envio com Nota Fiscal e Garantia.",
    icon: "Gift"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Como recebo meu produto?",
    answer: "Após completar seu grupo de 7 indicações diretas, seu produto é liberado automaticamente em nosso sistema. O envio é feito via transportadora segurada para todo o Brasil, com código de rastreio e Nota Fiscal em seu nome."
  },
  {
    question: "O que acontece se eu não completar as 7 indicações?",
    answer: "Você tem o prazo máximo de 12 meses para completar seu grupo. Caso não consiga atingir o objetivo nesse período, a plataforma aciona automaticamente a garantia Safeguard: Reembolso Integral do valor aportado, atualizado pela poupança, que pode ser pago em até 12 parcelas."
  },
  {
    question: "Quanto tempo tenho?",
    answer: "O prazo máximo de vigência do contrato é de 12 meses. Nesse período, a adesão é irrevogável. Se após 12 meses a meta não for alcançada, você recebe 100% do seu capital de volta graças à nossa política de Reembolso Garantido."
  },
  {
    question: "Como funcionam as comissões?",
    answer: "Além do desconto no produto, você pode atuar como consultor opcional. Oferecemos comissões em até 7 níveis: 7% no 1º nível, 4% no 2º, 3% no 3º, e percentuais decrescentes nos níveis seguintes."
  },
  {
    question: "Os produtos são originais?",
    answer: "Sim, absolutamente. Trabalhamos apenas com produtos novos, originais, lacrados de fábrica e com garantia oficial do fabricante. Todos acompanham Nota Fiscal."
  },
  {
    question: "Existe contrato?",
    answer: "Sim. Ao aderir ao Sete Amigos, você aceita nossos Termos de Uso e Regulamento, que funcionam como um contrato digital garantindo seus direitos e deveres, bem como as obrigações da plataforma."
  }
];
