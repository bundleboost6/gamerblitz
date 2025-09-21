
export type Product = {
  id: number;
  name: string;
  image: string;
  price: number;
  originalPrice?: number | null;
  dataAiHint?: string;
  objectFit?: 'cover' | 'contain' | null;
  active?: boolean;
};

export const products: Product[] = [
    {
        id: 2,
        name: '300 + 300 Bonus UC',
        image: 'https://i.pinimg.com/736x/7d/9d/1c/7d9d1c7cbef219c16874e0cf7ed9ad4a.jpg',
        price: 240.0,
        originalPrice: 449.0,
        dataAiHint: 'diamond chest',
        objectFit: 'cover',
        active: true,
    },
    {
        id: 3,
        name: '600 + 600 Bonus UC',
        image: 'https://i.pinimg.com/736x/7d/9d/1c/7d9d1c7cbef219c16874e0cf7ed9ad4a.jpg',
        price: 750.0,
        originalPrice: 899.0,
        dataAiHint: 'diamond stack',
        objectFit: 'cover',
        active: true,
    },
    {
        id: 4,
        name: '1500 + 1500 Bonus UC',
        image: 'https://i.pinimg.com/736x/7d/9d/1c/7d9d1c7cbef219c16874e0cf7ed9ad4a.jpg',
        price: 1900.0,
        originalPrice: 2199.0,
        dataAiHint: 'diamond treasure',
        objectFit: 'cover',
        active: true,
    },
    {
        id: 5,
        name: '3000 + 3000 Bonus UC',
        image: 'https://i.pinimg.com/736x/7d/9d/1c/7d9d1c7cbef219c16874e0cf7ed9ad4a.jpg',
        price: 3800.0,
        originalPrice: 4450.0,
        dataAiHint: 'diamond hoard',
        objectFit: 'cover',
        active: true,
    },
    {
        id: 6,
        name: '6000 + 6000 Bonus UC',
        image: 'https://i.pinimg.com/736x/7d/9d/1c/7d9d1c7cbef219c16874e0cf7ed9ad4a.jpg',
        price: 7500.0,
        originalPrice: 8900.0,
        dataAiHint: 'diamond wealth',
        objectFit: 'cover',
        active: true,
    },
    {
        id: 7,
        name: '8100 + 8100 Bonus UC',
        image: 'https://i.pinimg.com/736x/7d/9d/1c/7d9d1c7cbef219c16874e0cf7ed9ad4a.jpg',
        price: 8900.0,
        originalPrice: 10000.0,
        dataAiHint: 'diamond mountain',
        objectFit: 'cover',
        active: true,
    },
];

export const getProductById = (id: number): Product | undefined => {
  return products.find(p => p.id === id);
}
