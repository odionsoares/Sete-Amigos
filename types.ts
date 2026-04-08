export interface Product {
  id: string;
  name: string;
  category: string;
  marketPrice: number;
  ourPrice: number;
  image: string;
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
}
