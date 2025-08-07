
"use client";

import { useState } from 'react';
import { Search, Star, User, ShoppingCart, Minus, Plus, ChevronLeft, Zap, ShieldCheck, Headset, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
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
      <main className="min-h-screen bg-background text-foreground pb-28 pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex justify-around items-center py-3 border-b border-border text-sm text-muted-foreground">
             <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500"/>
                <span className="text-xs sm:text-sm">Fast</span>
             </div>
             <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-500"/>
                <span className="text-xs sm:text-sm">Safe</span>
             </div>
             <div className="flex items-center gap-2">
                <Headset className="w-4 h-4 text-blue-500"/>
                <span className="text-xs sm:text-sm">24/7</span>
             </div>
          </div>

          {/* Hero Section */}
          <section className="mt-6 sm:mt-8 flex gap-4 sm:gap-6 items-start">
            <div className="relative w-20 h-20 sm:w-28 sm:h-28 flex-shrink-0">
               <Image src="https://placehold.co/112x112.png" alt="Free Fire" width={112} height={112} className="rounded-lg border-2 border-border" data-ai-hint="game character"/>
            </div>
            <div className="flex-1">
              <h2 className="text-xl sm:text-3xl font-bold font-headline">Free Fire Max</h2>
              <p className="text-sm text-muted-foreground mt-1">100k+ Sold</p>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <Badge className="bg-yellow-400 text-yellow-900 font-bold px-2 py-0.5 text-xs sm:text-sm">5.0</Badge>
                <div className="flex items-center gap-0.5 text-yellow-400">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                </div>
                <span className="text-xs sm:text-sm text-muted-foreground">(9,643)</span>
              </div>
            </div>
            <div className="relative w-24 h-12 sm:w-36 sm:h-16 flex-shrink-0">
              <Image src="https://placehold.co/144x64.png" alt="Discount" layout="fill" objectFit="contain" data-ai-hint="gift box discount"/>
            </div>
          </section>


          {/* Product Grid */}
          <section className="mt-8 sm:mt-12">
            <h3 className="text-lg sm:text-xl font-bold font-headline mb-4 sm:mb-6">Select a top-up</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {products.map((product) => (
                <Card 
                  key={product.id} 
                  className={`bg-card border rounded-lg overflow-hidden group transition-all duration-300 ease-in-out hover:-translate-y-1 shadow-sm cursor-pointer ${selectedProduct?.id === product.id ? 'border-primary ring-2 ring-primary' : 'border-border'}`}
                  onClick={() => handleProductSelect(product)}
                >
                  <CardContent className="p-0">
                    <div className="relative h-24 sm:h-32">
                      <Image src={product.image} alt={product.name} layout="fill" className="object-cover" data-ai-hint={product.dataAiHint} />
                       <Badge className="absolute top-2 right-2 bg-primary/20 text-primary border-primary text-xs">TOP UP</Badge>
                    </div>
                    <div className="p-2 sm:p-3">
                      <h3 className="font-bold text-sm sm:text-base truncate group-hover:text-primary">{product.name}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">{product.seller}</p>
                      <div className="mt-2 flex flex-col items-start">
                        <div className="flex items-baseline gap-1">
                          <p className="text-base sm:text-lg font-bold text-red-500">₹{product.price.toFixed(2)}</p>
                          {product.originalPrice && (
                            <p className="text-xs sm:text-sm text-muted-foreground line-through">₹{product.originalPrice.toFixed(2)}</p>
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
            <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-lg p-2 sm:p-4 z-50">
              <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
                <div className="flex items-center gap-2 sm:gap-4 flex-1">
                    <div>
                        {selectedProduct.originalPrice && (
                             <div className="inline-flex items-center text-orange-600 text-xs sm:text-sm px-3 py-1 rounded-md mb-1 bg-orange-100/50" style={{background: 'linear-gradient(to right, rgba(255,165,0,0.1), rgba(255,165,0,0.2))'}}>
                                Savings ₹{((selectedProduct.originalPrice - selectedProduct.price) * quantity).toFixed(2)}
                                <ChevronRight className="h-4 w-4 ml-1" />
                            </div>
                        )}
                        <p className="text-lg sm:text-2xl font-bold text-red-500">
                            ₹{(selectedProduct.price * quantity).toFixed(2)}
                        </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-2">
                        <p className="text-sm text-muted-foreground">Quantity</p>
                        <div className="flex items-center gap-1">
                            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(-1)}><Minus className="h-4 w-4"/></Button>
                            <span className="font-bold text-lg w-10 text-center bg-gray-100 rounded-md py-1">{quantity}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(1)}><Plus className="h-4 w-4"/></Button>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex sm:hidden items-center gap-1">
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(-1)}><Minus className="h-4 w-4"/></Button>
                      <span className="font-bold text-base w-8 text-center bg-gray-100 rounded-md py-1">{quantity}</span>
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(1)}><Plus className="h-4 w-4"/></Button>
                  </div>
                  <Link href={generateOrderUrl()}>
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm sm:text-base px-4 sm:px-10 py-5 sm:py-6">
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
