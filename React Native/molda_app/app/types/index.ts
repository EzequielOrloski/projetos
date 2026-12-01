export interface ColorMaterial {
  name: string;
  color: string;
}

export interface PrintMaterial {
  name: string;
  description: string;
  icon: string;
  priceMultiplier: number;
  colors: ColorMaterial[];
}

export interface Maker {
  id: string;
  name: string;
  description: string;
  rating: number;
  distance: string;
  machines: string[];
  basePrice: number;
}