export interface Product {
  id: string;
  url: string;
  title: string;
  price: string;
  image: string;
  rating: number;
  features: string[];
  reviewCount: number;
}

export interface RoundupConfig {
  tone: 'Professional' | 'Witty' | 'Enthusiastic' | 'Neutral';
  language: string;
  format: 'Top 10 List' | 'Versus Mode' | 'Single Review';
  affiliateTag?: string;
}

export interface GeneratedContent {
  metaTitle: string;
  metaDescription: string;
  introduction: string;
  productReviews: {
    productId: string;
    content: string;
    pros: string[];
    cons: string[];
  }[];
  comparisonTable: {
    headers: string[];
    rows: { 
      productId: string;
      values: string[];
    }[];
  };
  conclusion: string;
}

export interface Roundup {
  id: string;
  title: string;
  date: string;
  status: 'Draft' | 'Published';
  products: Product[];
  config: RoundupConfig;
  content?: GeneratedContent;
}

export type ViewState = 'dashboard' | 'builder' | 'settings';