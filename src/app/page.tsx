
"use client";

import { useState } from 'react';
import { Star, Minus, Plus, ChevronRight, Zap, ShieldCheck, Headset } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

// Types
type Product = {
  id: number;
  name: string;
  seller: string;
  image: string;
  price: number;
  originalPrice?: number;
  dataAiHint?: string;
};

// Mock Data for Free Fire Max Diamonds
const products: Product[] = [
  { id: 1, name: "150 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "gamer character", price: 120.00, originalPrice: 150.00 },
  { id: 2, name: "320 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "action game", price: 250.00, originalPrice: 300.00 },
  { id: 3, name: "550 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "battle royale", price: 420.00 },
  { id: 4, name: "1100 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "gaming currency", price: 830.00, originalPrice: 900.00 },
  { id: 5, name: "2250 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "virtual items", price: 1650.00 },
  { id: 6, name: "3500 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "online game", price: 2500.00, originalPrice: 2800.00 },
  { id: 7, name: "4500 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "gamer gear", price: 3200.00 },
  { id: 8, name: "5800 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "esports prize", price: 4100.00 },
  { id: 9, name: "6500 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "diamond pack", price: 4600.00, originalPrice: 5000.00 },
  { id: 10, name: "7200 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "treasure chest", price: 5000.00 },
  { id: 11, name: "14400 Diamonds", seller: "Garena", image: "https://placehold.co/300x200.png", dataAiHint: "legendary loot", price: 10000.00, originalPrice: 12000.00 },
];

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(products[0]);
  const [quantity, setQuantity] = useState(1);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1);
  };
  
  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  }

  const generateOrderUrl = () => {
    if (!selectedProduct) return "";
    const params = new URLSearchParams();
    params.set('id', selectedProduct.id.toString());
    params.set('name', selectedProduct.name);
    params.set('price', selectedProduct.price.toString());
    params.set('quantity', quantity.toString());
    params.set('image', selectedProduct.image);
    return `/order?${params.toString()}`;
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background text-foreground pb-28 pt-16 font-body">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex justify-around items-center py-2.5 border-b border-border text-muted-foreground">
             <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-yellow-500"/>
                <span className="text-xs font-medium">Fast</span>
             </div>
             <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-green-500"/>
                <span className="text-xs font-medium">Safe</span>
             </div>
             <div className="flex items-center gap-1.5">
                <Headset className="w-4 h-4 text-blue-500"/>
                <span className="text-xs font-medium">24/7</span>
             </div>
          </div>

          {/* Hero Section */}
          <section className="mt-4 sm:mt-6 flex gap-4 items-start">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0">
               <Image src="https://placehold.co/112x112.png" alt="Free Fire Max" width={96} height={96} className="rounded-lg border border-border shadow-sm" data-ai-hint="game character"/>
            </div>
            <div className="flex-1">
              <h2 className="text-xl sm:text-2xl font-bold font-headline">Free Fire Max</h2>
              <p className="text-xs text-muted-foreground mt-1">100k+ Sold</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge className="bg-yellow-400 text-yellow-900 font-bold px-1.5 py-0.5 text-xs">5.0</Badge>
                <div className="flex items-center text-yellow-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                 <span className="text-xs text-muted-foreground">(9,643)</span>
              </div>
            </div>
            <div className="relative w-20 h-10 sm:w-28 sm:h-14 flex-shrink-0 self-center">
              <Image src="https://placehold.co/144x64.png" alt="Discount" layout="fill" objectFit="contain" data-ai-hint="gift box discount"/>
            </div>
          </section>


          {/* Product Grid */}
          <section className="mt-6 sm:mt-8">
            <h3 className="text-lg font-bold font-headline mb-4">Select a top-up</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {products.map((product) => (
                <Card 
                  key={product.id} 
                  className={`bg-card border rounded-lg overflow-hidden group transition-all duration-300 ease-in-out hover:-translate-y-1 shadow-sm cursor-pointer ${selectedProduct?.id === product.id ? 'border-primary ring-2 ring-primary' : 'border-border'}`}
                  onClick={() => handleProductSelect(product)}
                >
                  <CardContent className="p-0">
                    <div className="relative h-24 sm:h-28">
                      <Image src={product.image} alt={product.name} layout="fill" className="object-cover" data-ai-hint={product.dataAiHint} />
                       <Badge className="absolute top-1.5 right-1.5 bg-primary/20 text-primary border-primary text-xs font-semibold">TOP UP</Badge>
                    </div>
                    <div className="p-2 sm:p-3">
                      <h3 className="font-bold text-sm truncate group-hover:text-primary">{product.name}</h3>
                      <p className="text-xs text-muted-foreground">{product.seller}</p>
                      <div className="mt-1.5 flex flex-col items-start">
                        <div className="flex items-baseline gap-1.5">
                          <p className="text-base font-bold text-red-600">₹{product.price.toFixed(2)}</p>
                          {product.originalPrice && (
                            <p className="text-xs text-muted-foreground line-through">₹{product.originalPrice.toFixed(2)}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Bottom Bar */}
        {selectedProduct && (
            <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-lg p-2.5 sm:p-4 z-50">
              <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
                <div className="flex items-center gap-3 sm:gap-4 flex-1">
                    <div>
                        {selectedProduct.originalPrice && (
                             <div className="inline-flex items-center text-orange-600 text-[10px] px-1.5 py-0.5 rounded-md mb-0.5 bg-orange-100" style={{background: 'linear-gradient(to right, rgba(255,165,0,0.1), rgba(255,165,0,0.2))'}}>
                                Savings ₹{((selectedProduct.originalPrice - selectedProduct.price) * quantity).toFixed(2)}
                                <ChevronRight className="h-3 w-3 ml-0.5" />
                            </div>
                        )}
                        <p className="text-lg sm:text-xl font-bold text-red-600">
                            ₹{(selectedProduct.price * quantity).toFixed(2)}
                        </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-2">
                        <p className="text-sm text-muted-foreground">Quantity</p>
                        <div className="flex items-center gap-1">
                            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(-1)}><Minus className="h-4 w-4"/></Button>
                            <span className="font-bold text-base w-10 text-center bg-gray-100 dark:bg-gray-800 rounded-md py-1">{quantity}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(1)}><Plus className="h-4 w-4"/></Button>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex sm:hidden items-center gap-1">
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(-1)}><Minus className="h-4 w-4"/></Button>
                      <span className="font-bold text-sm w-8 text-center bg-gray-100 dark:bg-gray-800 rounded-md py-1">{quantity}</span>
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(1)}><Plus className="h-4 w-4"/></Button>
                  </div>
                  <Link href={generateOrderUrl()}>
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm px-4 sm:px-8 py-4 sm:py-5">
                        Top-up Now
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
        )}
      </main>
      <Footer />
    </>
  );
}
