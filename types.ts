
export enum StylePreset {
  Studio = 'Professional Studio',
  Lifestyle = 'Outdoor Lifestyle',
  Social = 'Social Media Aesthetic',
  Ecommerce = 'E-commerce (Amazon-style plain background)',
}

export enum AspectRatio {
  Landscape = '16:9',
  Portrait = '9:16',
  Square = '1:1',
}

export interface StockImage {
  id: string;
  url: string;
  alt: string;
}
