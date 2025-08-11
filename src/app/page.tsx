
"use client";

import { useState, useEffect } from 'react';
import { Star, Minus, Plus, ChevronRight, Zap, ShieldCheck, Headset, ThumbsUp, Gift, ChevronDown, Loader2, User, ChevronLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { InviteFriendsDialog } from '@/components/InviteFriendsDialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { SecurityGuaranteeSheet } from '@/components/SecurityGuaranteeSheet';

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
  color: string;
};

type TrustpilotReview = {
    title: string;
    content: string;
    author: string;
    time: string;
}

const sampleComments = [
    'Wow, double diamond mila mujhe!',
    'Youtube se dekh ke aaya hu, double diamond mil gaya, vishwas nahi ho raha.',
    'First time double diamond mila mujhe, bahut khush hu!',
    'Yeh app best hai, mujhe double diamond diya.',
    'Youtube wale bhaiya ne sahi kaha tha, diamond bonus milta hai!',
    'Wow! Free Fire Max diamond itna sasta mein!',
    'Youtube se dekh kar aaya hu diamond kharidne, aur mil bhi gaya.',
    'Bahut hi fast service hai. Turant top-up ho gaya.',
    'Great service, will use again for sure. Very reliable.',
    'Business ke liye itna sundar app, kamaal hai!',
    'Instant delivery, highly recommended to all gamers.',
    'Thoda aur fast ho sakta tha, but overall good experience.',
    'Excellent experience! Bahut pasand aaya.',
    'Itna easy to use hai, koi bhi kar sakta hai.',
    'Seconds me diamonds mil gaye! Amazing!',
    'Reliable and trustworthy. Ab se yahin se top-up karunga.',
    'Definitely will be back for more diamonds.',
    'Sach me double offer milte hain yaha.',
    'Mera dost ne bataya tha iske bare me. Sahi me best hai.',
    'Customer support bhi bahut helpful hai.',
    'Itna sasta aur accha service, aur kya chahiye?',
    'Player ID daala aur top-up ho gaya. Super fast!',
    'Double diamond offer ke liye thanks!',
    'Pehle vishwas nahi hua, lekin ab to fan ho gaya is app ka.',
    'Bonus diamonds are real! Thanks GameBlitz.',
    'Sabse sasta diamond yahi milta hai.',
    'Youtube se aana safal raha. Double diamonds mile.',
    'Har baar yahi se top up karta hu. Best service.',
    'Thank you for the double diamond offer!',
    'My friend recommended this app, it\'s really the best.',
    'The customer support is also very helpful.',
    'Such a cheap and good service, what else do you need?',
    'Entered Player ID and top-up was done. Super fast!',
    'Thanks for the double diamond offer!',
    'At first I couldn\'t believe it, but now I\'m a fan of this app.',
    'Bonus diamonds are real! Thanks GameBlitz.',
    'The cheapest diamonds are available here.',
    'Coming from Youtube was successful. Got double diamonds.',
    'I top up from here every time. Best service.',
    'Mujhe laga tha scam hoga, par ye to 100% real hai.',
    'Double diamond ka offer live hai, jaldi karo!',
    'GameBlitz ne to dil jeet liya.',
    'Ab se no more costly top-ups. Only GameBlitz!',
    'Maine apne saare dosto ko iske baare me bata diya hai.',
    'Thank you, I received double diamonds.',
    'This is a very good app, I got bonus.',
    'I came from YouTube, the service is very fast.',
    'I top-up from here always, it\'s very cheap.',
    'Yaha se top up karna bahut aasan hai.',
    'Double diamond offer is the best offer.',
    'Mujhe mere diamonds 1 minute me mil gaye.',
    'Very happy with the service.',
    'Top-up successful, and I got bonus diamonds!',
    'Youtube video was right, this app is amazing.',
    'Cheapest price for Free Fire diamonds.',
    'I will tell my friends about this app.',
    'Double diamond offer is not fake!',
    'I love this app, got so many bonus diamonds.',
    'Finally, a trusted app for top-ups.',
    'This app is a lifesaver for gamers.',
    'Paisa vasool deal! Double diamonds rock!',
    'Youtube par video dekh kar hi install kiya tha.',
    'Mera top-up experience bahut accha tha.',
    'Bonus he bonus. Maza aa gaya.',
    'Bahut tezi se top up hota hai, super!',
    'I thought it might be a scam, but it\'s 100% real.',
    'The double diamond offer is live, hurry up!',
    'GameBlitz has won my heart.',
    'From now on, no more costly top-ups. Only GameBlitz!',
    'I have told all my friends about this.',
    'Dhanyavaad, mujhe double diamonds mile.',
    'Yeh bahut accha app hai, mujhe bonus mila.',
    'Main YouTube se aaya hu, service bahut fast hai.',
    'Main hamesha yahin se top-up karta hu, bahut sasta hai.',
    'Topping up from here is very easy.',
    'Double diamond offer sabse accha offer hai.',
    'I got my diamonds in 1 minute.',
    'Service se bahut khush hu.',
    'Top-up safal, aur mujhe bonus diamonds mile!',
    'YouTube video sahi thi, yeh app kamaal ka hai.',
    'Free Fire diamonds ke liye sabse sasta daam.',
    'Main apne dosto ko is app ke baare me bataunga.',
    'Double diamond offer jhoota nahi hai!',
    'Mujhe yeh app pasand hai, itne saare bonus diamonds mile.',
    'Aakhirkaar, top-ups ke liye ek bharosemand app.',
    'Yeh app gamers ke liye jeevan rakshak hai.',
    'Paisa vasool deal! Double diamonds rock!',
    'Maine YouTube par video dekh kar hi install kiya tha.',
    'Mera top-up anubhav bahut accha tha.',
    'Bonus hi bonus. Maza aa gaya.',
    'Bahut tezi se top-up hota hai, super!',
];

const newProductImage = "https://res.cloudinary.com/rivalry/image/fetch/q_50/https%3A%2F%2Fimages.prismic.io%2Frivalryglhf%2FZo0YzB5LeNNTw7xf_FreeFireDiamonds.jpg%3Fauto%3Dformat%2Ccompress?width=900";

const products: Product[] = [
    { id: 1, name: "100 Diamond + 100 Bonus", seller: "Garena", image: newProductImage, dataAiHint: "gamer character", price: 80.00 },
    { id: 2, name: "310 Diamond + 310 Bonus", seller: "Garena", image: newProductImage, dataAiHint: "action game", price: 240.00 },
    { id: 3, name: "520 Diamond + 520 Bonus", seller: "Garena", image: newProductImage, dataAiHint: "battle royale", price: 400.00 },
    { id: 4, name: "1060 Diamond + 1060 Bonus", seller: "Garena", image: newProductImage, dataAiHint: "gaming currency", price: 800.00 },
    { id: 5, name: "2180 Diamond + 2180 Bonus", seller: "Garena", image: newProductImage, dataAiHint: "virtual items", price: 1600.00 },
    { id: 6, name: "5600 Diamond + 5600 Bonus", seller: "Garena", image: newProductImage, dataAiHint: "online game", price: 4000.00 },
    { id: 7, name: "Monthly Membership", seller: "Garena", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBZkkFQ9zKDTzMWWHhTK1eG488etpo2Zlf-0MfTEcORdOeqzZ0Ony4VOLO&s=10", dataAiHint: "membership", price: 799.00 },
    { id: 8, name: "Weekly Membership", seller: "Garena", image: "https://staticg.sportskeeda.com/editor/2022/02/df9c7-16444666926088-1920.jpg?w=640", dataAiHint: "weekly membership", price: 159.00 },
    { id: 9, name: "30 Days Membership", seller: "Garena", image: "https://img.itemku.com/library/images/product/cover/1699592186_8d15582f-87d3-469b-9860-2641f6e52dc0.webp", dataAiHint: "30 day membership", price: 159.00 },
];

const avatarColors = [
    'bg-red-200', 'bg-blue-200', 'bg-green-200', 'bg-yellow-200', 'bg-purple-200', 'bg-pink-200', 'bg-indigo-200', 'bg-teal-200'
]
const initialReviews: Omit<Review, 'comment' | 'color'>[] = [
  { id: 'U1067483594', avatar: 'https://placehold.co/40x40.png', dataAiHint: 'gamer avatar', date: 'Mar 20, 2025', purchase: 'Purchased 625 Diamond', rating: 5, helpfulCount: 1274 },
  { id: 'U1068297336', avatar: 'https://placehold.co/40x40.png', dataAiHint: 'profile picture', date: 'Mar 19, 2025', purchase: 'Purchased 520+52 Diamonds', rating: 5, helpfulCount: 976 },
  { id: 'U1068413014', avatar: 'https://placehold.co/40x40.png', dataAiHint: 'gaming character', date: 'Mar 20, 2025', purchase: 'Purchased 625 Diamond', rating: 5, helpfulCount: 897 },
  { id: 'U1068413015', avatar: 'https://placehold.co/40x40.png', dataAiHint: 'user icon', date: 'Mar 21, 2025', purchase: 'Purchased 1100 Diamond', rating: 4, helpfulCount: 750 },
  { id: 'U1068413016', avatar: 'https://placehold.co/40x40.png', dataAiHint: 'user icon', date: 'Mar 22, 2025', purchase: 'Purchased 150 Diamond', rating: 5, helpfulCount: 650 },
  { id: 'U1068413017', avatar: 'https://placehold.co/40x40.png', dataAiHint: 'player one', date: 'Mar 23, 2025', purchase: 'Purchased 320 Diamonds', rating: 5, helpfulCount: 550 },
  { id: 'U1068413018', avatar: 'https://placehold.co/40x40.png', dataAiHint: 'player two', date: 'Mar 24, 2025', purchase: 'Purchased 550 Diamonds', rating: 4, helpfulCount: 450 },
  { id: 'U1068413019', avatar: 'https://placehold.co/40x40.png', dataAiHint: 'player three', date: 'Mar 25, 2025', purchase: 'Purchased 150 Diamond', rating: 5, helpfulCount: 350 },
  { id: 'U1068413020', avatar: 'https://placehold.co/40x40.png', dataAiHint: 'player four', date: 'Mar 26, 2025', purchase: 'Purchased 320 Diamonds', rating: 5, helpfulCount: 250 },
];

const trustpilotReviews: TrustpilotReview[] = [
    { title: "Really really cheap and reliable", content: "Really really cheap and reliable", author: "Aarav Sharma", time: "7 hours ago"},
    { title: "Fast and easy", content: "The transaction was smooth and I got my diamonds instantly.", author: "Priya Patel", time: "1 day ago"},
    { title: "Excellent service", content: "I had an issue and customer support was very helpful.", author: "Rohan Kumar", time: "2 days ago"},
    { title: "Great prices!", content: "Best prices for diamonds I could find on the web.", author: "Ananya Singh", time: "3 days ago"},
];


const totalReviewsAvailable = 9647;

const ratingsDistribution = [
    { stars: 5, percentage: 95, count: 9165 },
    { stars: 4, percentage: 4, count: 386 },
    { stars: 3, percentage: 1, count: 96 },
    { stars: 2, percentage: 0, count: 0 },
    { stars: 1, percentage: 0, count: 0 },
]

const TrustpilotStar = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M31.125 12.125H19.875L16 1.25L12.125 12.125H0.875L10.25 18.75L6.375 29.625L16 23.125L25.625 29.625L21.75 18.75L31.125 12.125Z" fill="#00B67A"/>
    </svg>
)

const InfoSection = () => (
    <div className="mt-8 space-y-6 text-xs text-muted-foreground">
        <div>
            <h3 className="font-bold text-sm text-foreground mb-2">Free Fire Diamond Top-up Guidance</h3>
            <p>Please make sure to fill in the correct Player ID. We are not responsible for any wrong top-up due to incorrect ID provided.</p>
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
            <p className="text-destructive">Player ID</p>
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-1">Free Fire Recharge Result</h3>
            <p>After the recharge is successful, you can log in to the game to check the diamond balance.</p>
        </div>
        <div>
            <h3 className="font-bold text-sm text-foreground mb-2">How to get Free Fire Player ID + Character Name in the game?</h3>
            <Image src="https://gamegyan.com/wp-content/uploads/2024/11/Badge-99-Free-Fire-Uid-and-gameplay-1536x806.webp" alt="How to find UID" width={600} height={300} className="rounded-lg border shadow-sm" data-ai-hint="game tutorial screenshot" />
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
            <h3 className="font-bold text-sm text-foreground mb-2">How to Top Up Free Fire on GameBlitz?</h3>
            <ol className="list-decimal list-inside space-y-1 pl-4">
                <li>Select the amount of diamonds you want to purchase.</li>
                <li>Enter your Player ID.</li>
                <li>Proceed to payment and select your preferred payment method.</li>
                <li>Once the payment is complete, the diamonds will be added to your account instantly.</li>
            </ol>
        </div>
    </div>
);


const UserReviews = ({reviews, onHelpfulClick, clickedHelpful}: {reviews: Review[], onHelpfulClick: (reviewId: string) => void, clickedHelpful: string[]}) => (
    <div className="mt-8 space-y-4">
        {reviews.map((review) => (
            <Card key={review.id} className="bg-card shadow-sm border">
                <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                        <div className={`h-10 w-10 rounded-full ${review.color} flex items-center justify-center`}>
                            <User className="h-5 w-5 text-gray-600/80" />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center">
                                <p className="text-sm font-bold">{review.id}</p>
                                <div className="flex items-center gap-0.5 text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">{review.date} | {review.purchase}</p>
                            <p className="text-sm mt-3">{review.comment}</p>
                            <div className="mt-4">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-xs h-8 rounded-full bg-secondary text-muted-foreground hover:bg-muted font-normal disabled:opacity-70"
                                  onClick={() => onHelpfulClick(review.id)}
                                  disabled={clickedHelpful.includes(review.id)}
                                >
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
)

const TrustpilotSection = () => (
    <section className="bg-card border rounded-xl p-4 sm:p-6 shadow-sm mt-8">
        <div className="flex items-center gap-2">
            <TrustpilotStar />
            <h3 className="text-xl font-bold font-headline">Trustpilot</h3>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
            <p className="font-bold">TrustScore 4.9</p>
            <p className="text-muted-foreground text-sm">|</p>
            <p className="text-muted-foreground text-sm underline">23,214 reviews</p>
        </div>
        
        <Carousel
            opts={{
                align: "start",
                loop: true,
            }}
            className="w-full mt-4"
        >
            <CarouselContent>
                {trustpilotReviews.map((review, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/1">
                         <Card>
                            <CardContent className="p-4">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <div key={i} className="bg-[#00B67A] w-6 h-6 flex items-center justify-center">
                                            <Star className="w-4 h-4 text-white fill-white"/>
                                        </div>
                                    ))}
                                </div>
                                <h4 className="font-bold mt-3">{review.title}</h4>
                                <p className="text-sm text-muted-foreground mt-1">{review.content}</p>
                                <p className="text-sm mt-3">{review.author}, <span className="text-muted-foreground">{review.time}</span></p>
                            </CardContent>
                         </Card>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4" />
            <CarouselNext className="-right-4" />
        </Carousel>
    </section>
);

const ProductCardLoader = () => (
    <div className="absolute inset-0 bg-background/80 flex items-center justify-center z-20">
        <div className="relative h-10 w-10">
            <div className="absolute inset-0 border-2 border-primary/20 rounded-full"></div>
            <div className="absolute inset-0 border-t-2 border-t-primary rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-base font-headline font-bold text-primary/80">GB</span>
            </div>
       </div>
    </div>
);


export default function Home() {
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [clickedHelpful, setClickedHelpful] = useState<string[]>([]);
  const [isInviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [loginId, setLoginId] = useState<string | null>(null);
  const [reviewsToShow, setReviewsToShow] = useState(4);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [allInitialReviewsShown, setAllInitialReviewsShown] = useState(false);
  const [isTopUpLoading, setIsTopUpLoading] = useState(false);
  const [isSecuritySheetOpen, setSecuritySheetOpen] = useState(false);
  const [loadingProductId, setLoadingProductId] = useState<number | null>(null);

  useEffect(() => {
    // Check login status
    if (typeof window !== 'undefined') {
        const storedLoginId = localStorage.getItem('loginId');
        setLoginId(storedLoginId);

        const isNewUser = !localStorage.getItem('hasVisited');
        if (isNewUser) {
            // Logic for new users can go here if needed in the future
        }
    }
      
    // Randomize comments on initial load
    const randomizedReviews = initialReviews.map(review => ({
      ...review,
      comment: sampleComments[Math.floor(Math.random() * sampleComments.length)],
      color: avatarColors[Math.floor(Math.random() * avatarColors.length)]
    }));
    setReviews(randomizedReviews);
  }, []);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = ''; // This is required for Chrome
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  const handleProductSelect = (product: Product) => {
    if (loadingProductId !== null) return;
    setLoadingProductId(product.id);
    setTimeout(() => {
        setSelectedProduct(product);
        setQuantity(1);
        setLoadingProductId(null);
    }, 300);
  };
  
  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  }
  
  const handleHelpfulClick = (reviewId: string) => {
    if (clickedHelpful.includes(reviewId)) return;

    setReviews(prevReviews => 
      prevReviews.map(review => 
        review.id === reviewId 
          ? { ...review, helpfulCount: review.helpfulCount + 1 }
          : review
      )
    );
    setClickedHelpful(prevClicked => [...prevClicked, reviewId]);
  };
  
  const handleGiftClick = () => {
    if (loginId) {
      setInviteDialogOpen(true);
    } else {
      router.push('/login');
    }
  };
  
  const handleTopUpClick = () => {
    if (!selectedProduct) return;
    setIsTopUpLoading(true);

    if (loginId) {
        router.push(generateOrderUrl());
    } else {
        const orderUrl = generateOrderUrl();
        // Save the intended destination to redirect after login
        localStorage.setItem('redirectAfterLogin', orderUrl);
        router.push('/login');
    }
  };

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
  
  const handleShowMoreReviews = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
        setReviewsToShow(prev => {
            const newCount = prev + 5;
            if (newCount >= reviews.length) {
                setAllInitialReviewsShown(true);
                return reviews.length;
            }
            return newCount;
        });
        setIsLoadingMore(false);
    }, 1000);
  };
  
  const displayedReviews = reviews.slice(0, reviewsToShow);

  return (
    <>
      <Header />
       <InviteFriendsDialog open={isInviteDialogOpen} onOpenChange={setInviteDialogOpen} />
       <SecurityGuaranteeSheet open={isSecuritySheetOpen} onOpenChange={setSecuritySheetOpen} />
      <main className={`min-h-screen bg-background text-foreground font-body ${selectedProduct ? 'pb-32' : 'pb-6'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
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
                <Link href="/reviews" className="flex items-center gap-1.5 group">
                  <Badge className="bg-yellow-400 text-yellow-900 font-bold px-1.5 py-0.5 text-[10px]">5.0</Badge>
                  <div className="flex items-center text-yellow-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <span className="text-xs text-muted-foreground group-hover:underline">(9,643)</span>
                  <ChevronRight className="w-3 h-3 text-muted-foreground" />
                </Link>
              </div>
            </div>
            <div
              className="w-auto cursor-pointer group"
              onClick={handleGiftClick}
            >
              <div 
                className="relative flex items-center justify-center text-white bg-gradient-to-r from-amber-400 to-orange-500 rounded-md px-2 py-1 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <Gift className="w-3.5 h-3.5 mr-1" />
                <p className="text-[10px] leading-tight font-bold">10% OFF!</p>
              </div>
            </div>
          </section>

          <section className="my-4">
              <div 
                className="flex items-center justify-between p-2 rounded-lg bg-teal-50 dark:bg-teal-900/50 cursor-pointer"
                onClick={() => setSecuritySheetOpen(true)}
               >
                  <div className="flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                      <span className="text-xs font-semibold text-teal-800 dark:text-teal-200">GameBlitz Security Guarantee</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              </div>
          </section>

          {/* Product Grid */}
          <section className="mt-6">
            <h3 className="text-sm font-bold font-headline mb-3">Select a top-up</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((product) => (
                <Card 
                  key={product.id} 
                  className={`bg-card border rounded-lg overflow-hidden group transition-all duration-200 ease-in-out shadow-sm cursor-pointer relative ${selectedProduct?.id === product.id ? 'border-primary ring-2 ring-primary' : 'border-border'}`}
                  onClick={() => handleProductSelect(product)}
                >
                  {loadingProductId === product.id && <ProductCardLoader />}
                  <CardContent className="p-0 relative">
                    <div className="relative h-24 sm:h-28">
                      <Image src={product.image} alt={product.name} layout="fill" className="object-cover" data-ai-hint={product.dataAiHint} />
                       <Badge className="absolute top-1.5 right-1.5 bg-primary text-primary-foreground text-[10px] font-semibold border-primary backdrop-blur-sm">TOP UP</Badge>
                    </div>
                    <div className="p-3">
                      <h3 className="font-headline font-bold text-sm sm:text-base text-foreground break-words min-h-[40px]">{product.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{product.seller}</p>
                      <div className="mt-2 flex flex-col items-start">
                        <div className="flex items-baseline gap-1.5">
                          <p className="text-base sm:text-lg font-bold text-destructive font-headline">₹{product.price.toFixed(2)}</p>
                          {product.originalPrice && (
                            <p className="text-xs sm:text-sm text-muted-foreground line-through font-headline">₹{product.originalPrice.toFixed(2)}</p>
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

          <InfoSection />
          
           <section className="bg-card border rounded-xl p-4 sm:p-6 shadow-sm mt-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-base font-bold font-headline">Ratings & Reviews</h3>
                <Link href="/reviews" className="hover:underline">
                    <Button variant="link" className="text-primary pr-0 text-xs">View All</Button>
                </Link>
              </div>
              <div className="flex flex-col sm:flex-row gap-6 sm:items-center">
                  <div className="flex flex-col items-center justify-center bg-secondary rounded-lg p-4 sm:w-48 text-center">
                      <p className="text-5xl font-bold font-headline">5.0</p>
                      <div className="flex items-center gap-1 mt-1 text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 fill-current" />
                          ))}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">9,647 reviews</p>
                  </div>
                  <div className="flex-1 space-y-2">
                      {ratingsDistribution.map(item => (
                          <div key={item.stars} className="flex items-center gap-2 text-xs">
                              <div className="flex items-center gap-1 w-8 text-muted-foreground">
                                <span>{item.stars}</span>
                                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                              </div>
                              <Progress value={item.percentage} className="h-2 flex-1 bg-muted" />
                              <span className="w-12 text-right text-muted-foreground">{item.count.toLocaleString()}</span>
                          </div>
                      ))}
                  </div>
              </div>
          </section>

          <UserReviews reviews={displayedReviews} onHelpfulClick={handleHelpfulClick} clickedHelpful={clickedHelpful} />
          
         <div className="mt-6 text-center">
            {isLoadingMore ? (
                 <Button variant="outline" disabled className="w-full sm:w-auto hover:bg-muted transition-colors duration-300 shadow-sm font-semibold border-border text-foreground">
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Loading...
                </Button>
            ) : allInitialReviewsShown ? (
                 <Link href="/reviews">
                    <Button variant="outline" className="w-full sm:w-auto hover:bg-muted transition-colors duration-300 shadow-sm font-semibold border-border text-foreground">
                        View All Reviews
                        <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                </Link>
            ) : (
                <Button variant="outline" onClick={handleShowMoreReviews} className="w-full sm:w-auto hover:bg-muted transition-colors duration-300 shadow-sm font-semibold border-border text-foreground">
                    Show more
                    <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
            )}
        </div>
        
        <TrustpilotSection />

        </div>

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
                        <p className="text-base sm:text-lg font-bold text-destructive font-headline">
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
                   <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base h-10 px-6 sm:h-11 sm:px-8" onClick={handleTopUpClick} disabled={isTopUpLoading}>
                      {isTopUpLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                      Top-up Now
                  </Button>
                </div>
              </div>
            </div>
        )}
      </main>
      <Footer />
    </>
  );
}

    