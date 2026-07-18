export interface Variant {
  id: string;
  name: string;
  colorCode: string;
}

export interface Product {
  id: string;
  stepId: number; // 1: Cameras, 2: Plans, 3: Sensors, 4: Accessories
  title: string;
  description: string;
  learnMoreUrl?: string;
  badge?: string; 
  variants?: Variant[];
  priceNormal: number;
  priceActive: number;
  imageType: 'v4' | 'pan' | 'floodlight' | 'doorbell' | 'battery' | 'sensor' | 'hub' | 'sdcard' | 'plan';
}

export interface SelectedItem {
  productId: string;
  variantId?: string; // Undefined if the product has no variants
  quantity: number;
}
