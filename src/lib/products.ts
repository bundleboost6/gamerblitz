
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
        image: 'https://picsum.photos/seed/1/200/200',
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
        image: 'https://picsum.photos/seed/2/200/200',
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
        image: 'https://picsum.photos/seed/3/200/200',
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
        image: 'https://picsum.photos/seed/4/200/200',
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
        image: 'https://picsum.photos/seed/5/200/200',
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
        image: 'https://picsum.photos/seed/6/200/200',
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
