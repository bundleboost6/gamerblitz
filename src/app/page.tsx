
"use client";

import { useState } from 'react';
import { Search, Star, User, ShoppingCart, Minus, Plus, X } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"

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
  const [isOrderInfoOpen, setIsOrderInfoOpen] = useState(false);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1);
  };
  
  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  }

  return (
    <main className="min-h-screen bg-background text-foreground pb-28">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <header className="flex justify-between items-center py-4 sticky top-0 z-50 bg-background border-b border-border shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary rounded-full"></div>
            <h1 className="text-2xl font-bold text-foreground">LOKEE</h1>
          </div>
          <div className="relative flex-1 max-w-lg hidden sm:block">
            <Input placeholder="Search" className="bg-card border-border pl-10" />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <User className="mr-2 h-4 w-4" /> Guest Login
            </Button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="mt-8 flex gap-8 items-start">
          <div className="relative w-40 h-40">
             <Image src="https://placehold.co/160x160.png" alt="Free Fire Max" width={160} height={160} className="rounded-lg" data-ai-hint="game character"/>
          </div>
          <div>
            <h2 className="text-3xl font-bold">Free Fire Max Diamonds</h2>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <span className="text-muted-foreground">(1.1M+)</span>
            </div>
             <p className="text-green-600 mt-1 text-sm">9.8M+ Sold</p>
             <div className="mt-4 flex gap-2">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Official Distributor</Button>
                <Button variant="outline">Direct</Button>
                <Button variant="outline">API</Button>
             </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="mt-12">
          <div className="grid grid-cols-2 gap-6">
            {products.map((product) => (
              <Card 
                key={product.id} 
                className={`bg-card border rounded-lg overflow-hidden group transition-all duration-300 ease-in-out hover:-translate-y-1 shadow-sm cursor-pointer ${selectedProduct?.id === product.id ? 'border-primary ring-2 ring-primary' : 'border-border'}`}
                onClick={() => handleProductSelect(product)}
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <Image src={product.image} alt={product.name} width={300} height={200} className="w-full h-48 object-cover" data-ai-hint={product.dataAiHint} />
                     <Badge className="absolute top-2 right-2 bg-primary/20 text-primary border-primary">TOP UP</Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg truncate group-hover:text-primary">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.seller}</p>
                    <div className="mt-4 flex justify-between items-center">
                      <div className="flex items-baseline gap-2">
                        <p className="text-xl font-bold text-primary">₹{product.price.toFixed(2)}</p>
                        {product.originalPrice && (
                          <p className="text-sm text-red-500 line-through">₹{product.originalPrice.toFixed(2)}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        
        <div className="text-center my-12">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Load More
            </Button>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      {selectedProduct && (
        <Dialog open={isOrderInfoOpen} onOpenChange={setIsOrderInfoOpen}>
          <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-lg p-4 z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={() => handleQuantityChange(-1)}><Minus/></Button>
                  <span className="font-bold text-lg w-10 text-center">{quantity}</span>
                  <Button variant="outline" size="icon" onClick={() => handleQuantityChange(1)}><Plus/></Button>
                </div>
                <div>
                  <p className="font-bold text-lg">{selectedProduct.name}</p>
                  <p className="text-xl font-bold text-primary">Total: ₹{(selectedProduct.price * quantity).toFixed(2)}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                  <Button variant="outline" size="icon">
                      <ShoppingCart/>
                  </Button>
                  <DialogTrigger asChild>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                        Top Up
                    </Button>
                  </DialogTrigger>
              </div>
            </div>
          </div>
          <DialogContent className="sm:max-w-[425px] p-0">
            <DialogHeader className="p-6 pb-0">
              <DialogTitle className="text-center text-xl font-bold relative">
                 <DialogClose className="absolute left-0 top-1/2 -translate-y-1/2">
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close</span>
                  </DialogClose>
                Order Information
              </DialogTitle>
            </DialogHeader>
            <div className="p-6 space-y-4">
              <div>
                <label htmlFor="uid" className="text-sm font-medium text-muted-foreground">*UID</label>
                <Input id="uid" placeholder="Please fill in the game UID" className="mt-1 border-primary focus:ring-primary" />
                <p className="mt-2 text-sm text-yellow-600 bg-yellow-100 p-2 rounded-md">Profile will be verified at Top-up Now</p>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6">
                Top-up Now
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </main>
  );
}
