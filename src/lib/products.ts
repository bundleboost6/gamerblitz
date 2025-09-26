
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
        image: 'https://c2c.fp.guinfra.com/file/646e02589e15b7093eef4271JS5jlJZc03?fop=imageView/2/w/340/h/340',
        price: 380.0,
        originalPrice: 449.0,
        dataAiHint: 'diamond chest',
        objectFit: 'contain',
        active: true,
    },
    {
        id: 3,
        name: '600 + 600 Bonus UC',
        image: 'https://c2c.fp.guinfra.com/file/646e0270d448e373136c65bdT1AZamLd03?fop=imageView/2/w/340/h/340',
        price: 750.0,
        originalPrice: 899.0,
        dataAiHint: 'diamond stack',
        objectFit: 'contain',
        active: true,
    },
    {
        id: 4,
        name: '1500 + 1500 Bonus UC',
        image: 'https://c2c.fp.guinfra.com/file/646e0289cc777c11287b119e3WhmTfeA03?fop=imageView/2/w/340/h/340',
        price: 1900.0,
        originalPrice: 2199.0,
        dataAiHint: 'diamond treasure',
        objectFit: 'contain',
        active: true,
    },
    {
        id: 5,
        name: '3000 + 3000 Bonus UC',
        image: 'https://c2c.fp.guinfra.com/file/646e02a9e0bff513201a0f789FF0gvpF03?fop=imageView/2/w/340/h/340',
        price: 3800.0,
        originalPrice: 4450.0,
        dataAiHint: 'diamond hoard',
        objectFit: 'contain',
        active: true,
    },
    {
        id: 6,
        name: '6000 + 6000 Bonus UC',
        image: 'https://c2c.fp.guinfra.com/file/646e02c1e0bff51486bd24f2eyk8U7FF03?fop=imageView/2/w/340/h/340',
        price: 7500.0,
        originalPrice: 8900.0,
        dataAiHint: 'diamond wealth',
        objectFit: 'contain',
        active: true,
    },
    {
        id: 7,
        name: '12000 + 12000 Bonus UC',
        image: 'https://c2c.fp.guinfra.com/file/646e02c1e0bff51486bd24f2eyk8U7FF03?fop=imageView/2/w/340/h/340',
        price: 14500.0,
        originalPrice: 17800.0,
        dataAiHint: 'diamond mountain',
        objectFit: 'contain',
        active: true,
    },
];

export const getProductById = (id: number): Product | undefined => {
  return products.find(p => p.id === id);
}

    