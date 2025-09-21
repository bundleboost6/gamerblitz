
export type Product = {
  id: number;
  name: string;
  seller: string;
  image: string;
  price: number;
  originalPrice?: number | null;
  dataAiHint?: string;
  objectFit?: 'cover' | 'contain' | null;
  active?: boolean;
};

export const products: Product[] = [
    {
        id: 1,
        name: '60 UC',
        seller: '7-11',
        image: 'https://res.cloudinary.com/di0n3j27n/image/upload/v1720880011/60uc_xzdol9.webp',
        price: 75.0,
        originalPrice: 89.0,
        dataAiHint: 'diamond pack',
        objectFit: 'contain',
        active: true,
    },
    {
        id: 2,
        name: '300 + 25 UC',
        seller: '7-11',
        image: 'https://res.cloudinary.com/di0n3j27n/image/upload/v1720880010/325uc_v3a9s6.webp',
        price: 380.0,
        originalPrice: 449.0,
        dataAiHint: 'diamond chest',
        objectFit: 'contain',
        active: true,
    },
    {
        id: 3,
        name: '600 + 60 UC',
        seller: '7-11',
        image: 'https://res.cloudinary.com/di0n3j27n/image/upload/v1720880011/660uc_qfispr.webp',
        price: 750.0,
        originalPrice: 899.0,
        dataAiHint: 'diamond stack',
        objectFit: 'contain',
        active: true,
    },
    {
        id: 4,
        name: '1500 + 300 UC',
        seller: '7-11',
        image: 'https://res.cloudinary.com/di0n3j27n/image/upload/v1720880011/1800uc_fub8p8.webp',
        price: 1900.0,
        originalPrice: 2199.0,
        dataAiHint: 'diamond treasure',
        objectFit: 'contain',
        active: true,
    },
    {
        id: 5,
        name: '3000 + 850 UC',
        seller: '7-11',
        image: 'https://res.cloudinary.com/di0n3j27n/image/upload/v1720880010/3850uc_gkf3p6.webp',
        price: 3800.0,
        originalPrice: 4450.0,
        dataAiHint: 'diamond hoard',
        objectFit: 'contain',
        active: true,
    },
    {
        id: 6,
        name: '6000 + 2100 UC',
        seller: '7-11',
        image: 'https://res.cloudinary.com/di0n3j27n/image/upload/v1720880011/8100uc_eg3kpc.webp',
        price: 7500.0,
        originalPrice: 8900.0,
        dataAiHint: 'diamond wealth',
        objectFit: 'contain',
        active: true,
    },
];

export const getProductById = (id: number): Product | undefined => {
  return products.find(p => p.id === id);
}
