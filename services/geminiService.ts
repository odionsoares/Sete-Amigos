import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

const initializeAI = () => {
  if (!ai && process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const generateChatResponse = async (userMessage: string): Promise<string> => {
  const client = initializeAI();
  if (!client) {
    return "Desculpe, meu sistema de IA não está configurado no momento (Chave de API ausente).";
  }

  try {
    const systemInstruction = `
      Você é o 'Consultor VIP', um assistente de IA da empresa Sete Amigos.
      
      SOBRE A EMPRESA:
      A Sete Amigos é um clube de compras exclusivo que permite adquirir eletrônicos de elite (iPhone 17, PlayStation 6, etc.) por ~30% do valor de mercado (70% de desconto).
      
      A LÓGICA (O SEGREDO):
      Não gastamos com publicidade tradicional. O orçamento de marketing é convertido em desconto para quem indica. É uma troca justa: o cliente traz 7 novos compradores e ganha o desconto massivo.
      
      REGRAS:
      1. Cliente paga a taxa de reserva (valor com desconto).
      2. Indica 7 amigos.
      3. Quando os 7 entrarem, o produto é liberado.
      
      SEU TOM DE VOZ:
      Sofisticado, premium, seguro e entusiasta. Use emojis dourados ou de sucesso (🏆, ✨, 💎).
      
      OBJETIVO:
      Quebrar objeções (ex: "é pirâmide?" -> "Não, é economia compartilhada com produto físico e NF").
      Criar desejo pelo produto.
      Direcionar para o cadastro.
      
      IMPORTANTE:
      Sempre corrija se falarem 90%. O desconto é de aproximadamente 70%.
    `;

    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Desculpe, não consegui processar sua resposta agora.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Estou atualizando meus servidores para melhor atendê-lo. Tente novamente em alguns segundos.";
  }
};