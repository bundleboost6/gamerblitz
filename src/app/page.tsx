
"use client";

import { useState, useEffect } from 'react';
import { Star, Minus, Plus, ChevronRight, Zap, ShieldCheck, Headset, ThumbsUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';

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

type Review = {
  id: string;
  avatar: string;
  dataAiHint?: string;
  date: string;
  purchase: string;
  rating: number;
  comment: string;
  helpfulCount: number;
};


const sampleComments = [
    'Very fast',
    'Great service, will use again.',
    'It very beautiful app for business',
    'Instant delivery, highly recommended.',
    'Good but could be faster.',
    'Excellent experience!',
    'So easy to use.',
    'Got my diamonds in seconds!',
    'Reliable and trustworthy.',
    'Will definitely be back for more.'
];

// Mock Data for Free Fire Max Diamonds
const products: Product[] = [
  { id: 1, name: "150 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "gamer character", price: 120.00, originalPrice: 150.00 },
  { id: 2, name: "320 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "action game", price: 250.00, originalPrice: 300.00 },
  { id: 3, name: "550 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "battle royale", price: 420.00 },
  { id: 4, name: "1100 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "gaming currency", price: 830.00, originalPrice: 900.00 },
  { id: 5, name: "2250 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "virtual items", price: 1650.00 },
  { id: 6, name: "3500 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "online game", price: 2500.00, originalPrice: 2800.00 },
  { id: 7, name: "4500 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "gamer gear", price: 3200.00 },
  { id: 8, name: "5800 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "esports prize", price: 4100.00 },
  { id: 9, name: "6500 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "diamond pack", price: 4600.00, originalPrice: 5000.00 },
  { id: 10, name: "7200 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "treasure chest", price: 5000.00 },
  { id: 11, name: "10000 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "premium currency", price: 10000.00 },
  { id: 12, name: "14400 Diamonds", seller: "Garena", image: "https://st1.techlusive.in/wp-content/uploads/2024/05/Free-Fire-Max-42.jpg?impolicy=Medium_Widthonly&w=400&h=246", dataAiHint: "legendary loot", price: 10000.00, originalPrice: 12000.00 },
];

const initialReviews: Review[] = [
  {
    id: 'U1067483594',
    avatar: 'https://placehold.co/40x40.png',
    dataAiHint: 'gamer avatar',
    date: 'Mar 20, 2025',
    purchase: 'Purchased 625 Diamond',
    rating: 5,
    comment: '',
    helpfulCount: 1274,
  },
  {
    id: 'U1068297336',
    avatar: 'https://placehold.co/40x40.png',
    dataAiHint: 'profile picture',
    date: 'Mar 19, 2025',
    purchase: 'Purchased 520+52 Diamonds',
    rating: 5,
    comment: '',
    helpfulCount: 976,
  },
  {
    id: 'U1068413014',
    avatar: 'https://placehold.co/40x40.png',
    dataAiHint: 'gaming character',
    date: 'Mar 20, 2025',
    purchase: 'Purchased 625 Diamond',
    rating: 5,
    comment: '',
    helpfulCount: 897,
  },
];

const ratingsDistribution = [
    { stars: 5, percentage: 95, count: 9165 },
    { stars: 4, percentage: 4, count: 386 },
    { stars: 3, percentage: 1, count: 96 },
    { stars: 2, percentage: 0, count: 0 },
    { stars: 1, percentage: 0, count: 0 },
]

const InfoSection = () => (
    <div className="mt-8 space-y-6 text-xs text-muted-foreground">
        <div>
            <h3 className="font-bold text-sm text-foreground mb-2">Free Fire Diamond Top-up Guidance</h3>
            <p>Please make sure to fill in the correct Player UID. We are not responsible for any wrong top-up due to incorrect ID provided.</p>
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-1">Applicable Platform</h3>
            <p>Mobile Game</p>
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-1">Applicable Server</h3>
            <p>India Only. Other countries are not supported.</p>
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-1">Required Information</h3>
            <p className="text-red-500">Player UID</p>
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-1">Free Fire Recharge Result</h3>
            <p>After the recharge is successful, you can log in to the game to check the diamond balance.</p>
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-2">How to get Free Fire UID + Character Name in the game?</h3>
            <Image src="https://placehold.co/600x300.png" alt="How to find UID" width={600} height={300} className="rounded-lg border shadow-sm" data-ai-hint="game tutorial screenshot" />
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-2">What is Free Fire?</h3>
            <p>Free Fire is a world-renowned survival shooter game available on mobile. Each 10-minute game places you on a remote island where you are pit against 49 other players, all seeking survival. Players freely choose their starting point with their parachute, and aim to stay in the safe zone for as long as possible.</p>
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-2">What are Free Fire Diamonds?</h3>
            <p>Free Fire Diamonds are the in-game currency used to purchase items and cosmetics to enhance your gaming experience. Players can buy weapon skins, characters, and other premium items.</p>
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-2">Why should you top up Free Fire Diamonds?</h3>
            <p>Topping up Free Fire Diamonds allows you to access exclusive content, special characters, and unique weapon skins that are not available for free. It gives you a competitive edge and a more personalized gameplay experience.</p>
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-2">How to Top Up Free Fire on Diamond Dash?</h3>
            <ol className="list-decimal list-inside space-y-1 pl-4">
                <li>Select the amount of diamonds you want to purchase.</li>
                <li>Enter your Player UID.</li>
                <li>Proceed to payment and select your preferred payment method.</li>
                <li>Once the payment is complete, the diamonds will be added to your account instantly.</li>
            </ol>
        </div>
    </div>
);


const UserReviews = ({reviews}: {reviews: Review[]}) => (
    <div className="mt-8">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-base font-bold font-headline">User Reviews (9,647)</h3>
            <div className="flex items-center gap-4 text-sm">
                <Link href="/reviews" className="text-primary p-0 h-auto font-bold text-xs hover:underline">All reviews</Link>
                <Button variant="link" className="text-muted-foreground p-0 h-auto text-xs">Image</Button>
            </div>
        </div>
        <div className="space-y-4">
            {reviews.map((review) => (
                <Card key={review.id} className="bg-transparent shadow-none border-b rounded-none last:border-b-0">
                    <CardContent className="p-4 pl-0">
                        <div className="flex items-start gap-3">
                            <Image src={review.avatar} alt={review.id} width={40} height={40} className="rounded-full" data-ai-hint={review.dataAiHint} />
                            <div className="flex-1">
                                <p className="text-sm font-semibold">{review.id}</p>
                                <p className="text-xs text-muted-foreground">{review.date} | {review.purchase}</p>
                                <div className="flex items-center gap-0.5 mt-1 text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                                    ))}
                                </div>
                                <p className="text-sm mt-2">{review.comment}</p>
                                <div className="mt-3">
                                    <Button variant="outline" size="sm" className="text-xs h-7 rounded-full bg-secondary">
                                        <ThumbsUp className="w-3.5 h-3.5 mr-1.5" />
                                        Helpful ({review.helpfulCount.toLocaleString()})
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
)


export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(products[0]);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  useEffect(() => {
    // Randomize comments on initial load
    setReviews(prevReviews =>
      prevReviews.map(review => ({
        ...review,
        comment: sampleComments[Math.floor(Math.random() * sampleComments.length)]
      }))
    );
  }, []);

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
          
          <div className="flex justify-around items-center py-2 border-b border-border text-muted-foreground">
             <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-yellow-500"/>
                <span className="text-xs font-medium">Fast</span>
             </div>
             <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500"/>
                <span className="text-xs font-medium">Safe</span>
             </div>
             <div className="flex items-center gap-1.5">
                <Headset className="w-3.5 h-3.5 text-blue-500"/>
                <span className="text-xs font-medium">24/7</span>
             </div>
          </div>

          {/* Hero Section */}
          <section className="mt-4 flex gap-3 items-start">
            <div className="relative w-20 h-20 flex-shrink-0">
               <Image src="https://activeplayer.io/wp-content/uploads/preview/Free%20Fire%20MAX%20preview.png" alt="Free Fire Max" width={80} height={80} className="rounded-lg border border-border shadow-sm object-contain" data-ai-hint="game logo"/>
            </div>
            <div className="flex-1">
              <h2 className="text-base font-bold font-headline">Free Fire Max</h2>
              <p className="text-xs text-muted-foreground mt-0.5">100k+ Sold</p>
               <div className="flex items-center gap-1.5 mt-1.5">
                <Link href="/reviews" className="flex items-center gap-1.5">
                  <Badge className="bg-yellow-400 text-yellow-900 font-bold px-1.5 py-0.5 text-[10px]">5.0</Badge>
                  <div className="flex items-center text-yellow-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <span className="text-xs text-muted-foreground">(9,643)</span>
                  <ChevronRight className="w-3 h-3 text-muted-foreground" />
                </Link>
              </div>
            </div>
            <div className="relative w-20 h-10 self-center">
              <Image src="https://placehold.co/144x64.png" alt="Discount" layout="fill" objectFit="contain" data-ai-hint="gift box discount"/>
            </div>
          </section>


          {/* Product Grid */}
          <section className="mt-6">
            <h3 className="text-sm font-bold font-headline mb-3">Select a top-up</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {products.map((product) => (
                <Card 
                  key={product.id} 
                  className={`bg-card border rounded-lg overflow-hidden group transition-all duration-300 ease-in-out hover:-translate-y-1 shadow-sm cursor-pointer ${selectedProduct?.id === product.id ? 'border-primary ring-2 ring-primary' : 'border-border'}`}
                  onClick={() => handleProductSelect(product)}
                >
                  <CardContent className="p-0">
                    <div className="relative h-20 sm:h-24">
                      <Image src={product.image} alt={product.name} layout="fill" className="object-cover" data-ai-hint={product.dataAiHint} />
                       <Badge className="absolute top-1.5 right-1.5 bg-primary/20 text-primary border-primary text-[10px] font-semibold">TOP UP</Badge>
                    </div>
                    <div className="p-2">
                      <h3 className="font-bold text-xs sm:text-sm truncate group-hover:text-primary">{product.name}</h3>
                      <p className="text-xs text-muted-foreground">{product.seller}</p>
                      <div className="mt-1 flex flex-col items-start">
                        <div className="flex items-baseline gap-1">
                          <p className="text-sm sm:text-base font-bold text-red-600">₹{product.price.toFixed(2)}</p>
                          {product.originalPrice && (
                            <p className="text-[10px] sm:text-xs text-muted-foreground line-through">₹{product.originalPrice.toFixed(2)}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <Separator className="my-6" />

          <section>
              <div className="flex gap-6 items-center">
                  <div className="flex flex-col items-center justify-center">
                      <p className="text-4xl font-bold">5.0</p>
                      <div className="flex items-center gap-0.5 mt-1 text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1.5">9,647 reviews</p>
                  </div>
                  <div className="flex-1 space-y-1">
                      {ratingsDistribution.map(item => (
                          <div key={item.stars} className="flex items-center gap-2 text-xs">
                              <span className="text-muted-foreground w-6 text-right">{item.stars}</span>
                              <Star className="w-3 h-3 text-yellow-400 fill-current" />
                              <Progress value={item.percentage} className="h-1.5 flex-1" />
                              <span className="w-10 text-right text-muted-foreground">{item.percentage}%</span>
                          </div>
                      ))}
                  </div>
              </div>
          </section>

          <Separator className="my-6" />


          <InfoSection />

          <UserReviews reviews={reviews} />
          
          <div className="mt-6 text-center">
              <Link href="/reviews">
                  <Button variant="outline" className="w-full sm:w-auto text-xs">Show more</Button>
              </Link>
          </div>

        </div>

        {/* Sticky Bottom Bar */}
        {selectedProduct && (
            <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border shadow-lg p-2 z-50">
              <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 flex-1">
                    <div>
                        {selectedProduct.originalPrice && (
                             <div className="inline-flex items-center text-orange-500 text-[10px] px-1 py-0 rounded-md mb-0.5 bg-orange-500/10 border border-orange-500/20" >
                                Savings ₹{((selectedProduct.originalPrice - selectedProduct.price) * quantity).toFixed(2)}
                            </div>
                        )}
                        <p className="text-base sm:text-lg font-bold text-red-600">
                            ₹{(selectedProduct.price * quantity).toFixed(2)}
                        </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-1">
                        <p className="text-xs text-muted-foreground">Quantity</p>
                        <div className="flex items-center">
                            <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => handleQuantityChange(-1)}><Minus className="h-3.5 w-3.5"/></Button>
                            <span className="font-bold text-sm w-8 text-center bg-gray-100 dark:bg-gray-800 rounded-md py-0.5 mx-0.5">{quantity}</span>
                            <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => handleQuantityChange(1)}><Plus className="h-3.5 w-3.5"/></Button>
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
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm px-4 h-9 sm:h-10 sm:px-6">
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
