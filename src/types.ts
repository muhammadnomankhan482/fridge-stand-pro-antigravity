export type Language = 'en' | 'ur';

export interface Product {
  id: string;
  name: { en: string; ur: string };
  price: number;
  originalPrice: number;
  image: string;
  description: { en: string; ur: string };
  features: { en: string[]; ur: string[] };
  specifications: {
    en: { label: string; value: string }[];
    ur: { label: string; value: string }[];
  };
  dimensions: { en: string; ur: string };
  maxWeight: { en: string; ur: string };
  material: { en: string; ur: string };
}

export interface Review {
  id: string;
  name: { en: string; ur: string };
  location: { en: string; ur: string };
  rating: number;
  text: { en: string; ur: string };
  date: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: { en: string; ur: string };
  summary: { en: string; ur: string };
  content: { en: string; ur: string };
  date: string;
  image: string;
  readTime: { en: string; ur: string };
}

export interface FAQItem {
  question: { en: string; ur: string };
  answer: { en: string; ur: string };
}

export type TrackingStatus = 'confirmed' | 'processing' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered';

export interface TrackingStage {
  status: TrackingStatus;
  label: { en: string; ur: string };
  description: { en: string; ur: string };
  isCompleted: boolean;
  timestamp?: string;
}

export interface Order {
  id: string; // generated like FS-XXXX
  customerName: string;
  phoneNumber: string;
  email: string;
  address: string;
  city: string;
  productName: string;
  productVariant?: string;
  quantity: number;
  totalPrice: number;
  message?: string;
  createdAt: string;
  shippingStatus: TrackingStatus;
  stages: TrackingStage[];
  dispatchDate?: string;
  estimatedDeliveryDate?: string;
}

export interface FormSubmissionPayload {
  formType: 'contact' | 'order' | 'inquiry' | 'whatsapp_backup' | 'newsletter' | 'dealer';
  customerName: string;
  phoneNumber: string;
  email: string;
  productName?: string;
  productVariant?: string;
  quantity?: number;
  message?: string;
  address?: string;
  city?: string;
  orderDetails?: string;
}
