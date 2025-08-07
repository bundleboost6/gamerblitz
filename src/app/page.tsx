
"use client";

import { useState } from 'react';
import { Search, Star, User, ShoppingCart, Minus, Plus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Footer from '@/components/Footer';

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
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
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
      <main className="min-h-screen bg-background text-foreground pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <header className="flex justify-between items-center py-4 sticky top-0 z-50 bg-background border-b border-border shadow-sm">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-full"></div>
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">Diamond Dash</h1>
            </div>
            <div className="relative flex-1 max-w-lg hidden sm:block mx-4">
              <Input placeholder="Search" className="bg-card border-border pl-10" />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-xs sm:text-sm">
                <User className="mr-1 sm:mr-2 h-4 w-4" /> Guest Login
              </Button>
            </div>
          </header>

          {/* Hero Section */}
          <section className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4 sm:gap-8 items-center sm:items-start">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex-shrink-0">
               <Image src="https://placehold.co/160x160.png" alt="Free Fire Max" width={160} height={160} className="rounded-lg" data-ai-hint="game character"/>
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold">Free Fire Max Diamonds</h2>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                </div>
                <span className="text-xs sm:text-sm text-muted-foreground">(1.1M+)</span>
              </div>
               <p className="text-green-600 mt-1 text-xs sm:text-sm">9.8M+ Sold</p>
               <div className="mt-3 sm:mt-4 flex gap-2 justify-center sm:justify-start">
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm">Official Distributor</Button>
                  <Button size="sm" variant="outline" className="text-xs sm:text-sm">Direct</Button>
                  <Button size="sm" variant="outline" className="text-xs sm:text-sm">API</Button>
               </div>
            </div>
          </section>

          {/* Product Grid */}
          <section className="mt-8 sm:mt-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product) => (
                <Card 
                  key={product.id} 
                  className={`bg-card border rounded-lg overflow-hidden group transition-all duration-300 ease-in-out hover:-translate-y-1 shadow-sm cursor-pointer ${selectedProduct?.id === product.id ? 'border-primary ring-2 ring-primary' : 'border-border'}`}
                  onClick={() => handleProductSelect(product)}
                >
                  <CardContent className="p-0">
                    <div className="relative">
                      <Image src={product.image} alt={product.name} width={300} height={200} className="w-full h-32 sm:h-48 object-cover" data-ai-hint={product.dataAiHint} />
                       <Badge className="absolute top-2 right-2 bg-primary/20 text-primary border-primary text-xs">TOP UP</Badge>
                    </div>
                    <div className="p-2 sm:p-4">
                      <h3 className="font-bold text-sm sm:text-lg truncate group-hover:text-primary">{product.name}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">{product.seller}</p>
                      <div className="mt-2 sm:mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                        <div className="flex items-baseline gap-1 sm:gap-2">
                          <p className="text-base sm:text-xl font-bold text-primary">₹{product.price.toFixed(2)}</p>
                          {product.originalPrice && (
                            <p className="text-xs sm:text-sm text-red-500 line-through">₹{product.originalPrice.toFixed(2)}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
          
          <div className="text-center my-8 sm:my-12">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Load More
              </Button>
          </div>
        </div>

        {/* Sticky Bottom Bar */}
        {selectedProduct && (
            <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-lg p-3 sm:p-4 z-50">
              <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 sm:gap-4 flex-1">
                  <div className="flex items-center gap-1 sm:gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8 sm:h-10 sm:w-10" onClick={() => handleQuantityChange(-1)}><Minus className="h-4 w-4"/></Button>
                    <span className="font-bold text-base sm:text-lg w-8 sm:w-10 text-center">{quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8 sm:h-10 sm:w-10" onClick={() => handleQuantityChange(1)}><Plus className="h-4 w-4"/></Button>
                  </div>
                  <div className="hidden sm:block">
                    <p className="font-bold text-sm sm:text-lg">{selectedProduct.name}</p>
                    <p className="text-base sm:text-xl font-bold text-primary">Total: ₹{(selectedProduct.price * quantity).toFixed(2)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-4">
                    <Button variant="outline" size="icon" className="h-8 w-8 sm:h-10 sm:w-10">
                        <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5"/>
                    </Button>
                    <Link href={generateOrderUrl()}>
                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground sm:px-8 h-10 text-sm">
                          Top Up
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
