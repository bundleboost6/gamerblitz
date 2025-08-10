

"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ChevronLeft, Star, ThumbsUp, ChevronUp, Loader2, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

// Types
type Review = {
  id: string;
  name: string;
  avatar: string;
  dataAiHint?: string;
  date: string;
  purchase: string;
  rating: number;
  comment: string;
  helpfulCount: number;
  color: string;
};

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

const avatarColors = [
    'bg-red-200', 'bg-blue-200', 'bg-green-200', 'bg-yellow-200', 'bg-purple-200', 'bg-pink-200', 'bg-indigo-200', 'bg-teal-200'
];

const indianNames = [
    'Aarav Sharma', 'Priya Patel', 'Rohan Kumar', 'Ananya Singh', 'Vikram Reddy', 'Isha Gupta', 'Aditya Joshi', 'Neha Chauhan', 'Karan Mehra', 'Sonia Verma', 'Rajesh Singh', 'Pooja Sharma'
];

// Generate a large number of fake reviews
const generateFakeReviews = (count: number): Review[] => {
  const sampleReviews: Omit<Review, 'id' | 'name' | 'date' | 'helpfulCount' | 'comment' | 'color'>[] = [
    {
      avatar: 'https://placehold.co/40x40.png',
      dataAiHint: 'gamer avatar',
      purchase: 'Purchased 100+10 Diamonds',
      rating: 5,
    },
    {
      avatar: 'https://placehold.co/40x40.png',
      dataAiHint: 'profile picture',
      purchase: 'Purchased 520+52 Diamonds',
      rating: 5,
    },
    {
      avatar: 'https://placehold.co/40x40.png',
      dataAiHint: 'gaming character',
      purchase: 'Purchased 625 Diamond',
      rating: 4,
    },
    {
      avatar: 'https://placehold.co/40x40.png',
      dataAiHint: 'user icon',
      purchase: 'Purchased 1100 Diamond',
      rating: 5,
    },
    {
      avatar: 'https://placehold.co/40x40.png',
      dataAiHint: 'player avatar',
      purchase: 'Purchased 150 Diamond',
      rating: 3,
    },
  ];

  const reviews: Review[] = [];
  for (let i = 0; i < count; i++) {
    const sample = sampleReviews[i % sampleReviews.length];
    const date = new Date();
    date.setDate(date.getDate() - (i % 30));
    const randomRating = Math.floor(Math.random() * 3) + 3; // 3, 4, or 5 stars
    reviews.push({
      ...sample,
      id: `U1068${(Math.random() * 10000000).toFixed(0)}${i}`,
      name: indianNames[i % indianNames.length],
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      helpfulCount: Math.floor(Math.random() * 2000),
      rating: randomRating,
      comment: '',
      color: avatarColors[Math.floor(Math.random() * avatarColors.length)],
    });
  }
  return reviews;
};

const allReviewsData = generateFakeReviews(9647);
const REVIEWS_PER_PAGE = 10;

const ratingsDistribution = [
    { stars: 5, percentage: 95, count: 9165 },
    { stars: 4, percentage: 4, count: 386 },
    { stars: 3, percentage: 1, count: 96 },
    { stars: 2, percentage: 0, count: 0 },
    { stars: 1, percentage: 0, count: 0 },
]

export default function ReviewsPage() {
  const router = useRouter();
  const [allReviews, setAllReviews] = useState<Review[]>([]);
  const [displayedReviews, setDisplayedReviews] = useState<Review[]>([]);
  const [reviewsToShow, setReviewsToShow] = useState(REVIEWS_PER_PAGE);
  const [isLoading, setIsLoading] = useState(false);
  
  const [clickedHelpful, setClickedHelpful] = useState<string[]>([]);
  const [filter, setFilter] = useState('all');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Randomize comments on initial load
    setAllReviews(
      allReviewsData.map(review => ({
        ...review,
        comment: sampleComments[Math.floor(Math.random() * sampleComments.length)]
      }))
    );
  }, []);
  
  const filteredReviews = useMemo(() => {
    if (filter === 'all') {
      return allReviews;
    }
    return allReviews.filter(review => review.rating === parseInt(filter));
  }, [allReviews, filter]);

  useEffect(() => {
    setDisplayedReviews(filteredReviews.slice(0, REVIEWS_PER_PAGE));
    setReviewsToShow(REVIEWS_PER_PAGE);
  }, [filteredReviews]);


  const loadMoreReviews = useCallback(() => {
    if (isLoading || displayedReviews.length >= filteredReviews.length) return;

    setIsLoading(true);
    setTimeout(() => {
      const nextReviewsToShow = reviewsToShow + REVIEWS_PER_PAGE;
      setDisplayedReviews(filteredReviews.slice(0, nextReviewsToShow));
      setReviewsToShow(nextReviewsToShow);
      setIsLoading(false);
    }, 1000); // Simulate network delay
  }, [isLoading, displayedReviews.length, filteredReviews, reviewsToShow]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      if (window.innerHeight + document.documentElement.scrollTop + 100 >= document.documentElement.offsetHeight) {
        loadMoreReviews();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [loadMoreReviews]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleFilterChange = (value: string) => {
    setFilter(value);
  }
  
  const handleHelpfulClick = (reviewId: string) => {
    if (clickedHelpful.includes(reviewId)) return;

    const updateReviews = (reviews: Review[]) => 
        reviews.map(review => 
            review.id === reviewId 
            ? { ...review, helpfulCount: review.helpfulCount + 1 }
            : review
        );

    setAllReviews(prev => updateReviews(prev));
    setDisplayedReviews(prev => updateReviews(prev));

    setClickedHelpful(prevClicked => [...prevClicked, reviewId]);
  };

  const LoadingSkeletons = () => (
    <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
             <div key={i} className="flex items-start gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-40" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-3/4" />
                </div>
            </div>
        ))}
    </div>
  )

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
        <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10 h-14">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8 hover:bg-accent hover:text-accent-foreground">
                <ChevronLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-bold text-center flex-1 font-headline">Reviews</h1>
            <div className="w-8"></div>
        </header>
         <main className="flex-grow font-body">
            <div className="max-w-4xl mx-auto">
                <div className="p-4 sm:p-6">
                    <section className="flex justify-between items-center">
                        <div>
                            <h1 className="text-xl font-bold">Free Fire Max</h1>
                            <p className="text-sm text-muted-foreground mt-1">Sales Volume: 100k+</p>
                        </div>
                        <Image src="https://activeplayer.io/wp-content/uploads/preview/Free%20Fire%20MAX%20preview.png" alt="Free Fire Max" width={60} height={60} className="rounded-lg border" data-ai-hint="game logo" />
                    </section>

                    <hr className="my-4"/>

                    <section>
                        <h2 className="text-base font-bold mb-3">Review: Free Fire Max Top-Up</h2>
                        <div className="flex gap-6">
                            <div className="flex flex-col items-center justify-center">
                                <p className="text-5xl font-bold">5.0</p>
                                <div className="flex items-center gap-0.5 mt-1 text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-current" />
                                    ))}
                                </div>
                                <p className="text-sm text-muted-foreground mt-1.5">{allReviews.length.toLocaleString()} reviews</p>
                            </div>
                            <div className="flex-1 space-y-1.5">
                                {ratingsDistribution.map(item => (
                                    <div key={item.stars} className="flex items-center gap-3 text-sm">
                                        <span className="text-muted-foreground">{item.stars} stars</span>
                                        <Progress value={item.percentage} className="h-2 flex-1" />
                                        <span className="w-10 text-right text-muted-foreground">{item.count.toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-4">
                             <Select value={filter} onValueChange={handleFilterChange}>
                                <SelectTrigger className="w-[180px] h-9 text-xs">
                                    <SelectValue placeholder="All reviews" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All reviews</SelectItem>
                                    <SelectItem value="5">5 stars only</SelectItem>
                                    <SelectItem value="4">4 stars only</SelectItem>
                                    <SelectItem value="3">3 stars only</SelectItem>
                                    <SelectItem value="2">2 stars only</SelectItem>
                                    <SelectItem value="1">1 star only</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </section>
                </div>

                <hr />

                <div className="p-4 sm:p-6 text-xs">
                    <div className="space-y-4">
                    {displayedReviews.map((review) => (
                        <Card key={review.id} className="bg-transparent shadow-none border-0 p-0">
                        <CardContent className="p-0">
                            <div className="flex items-start gap-3">
                            <div className="relative">
                                <div className={`h-10 w-10 rounded-full ${review.color} flex items-center justify-center`}>
                                    <User className="h-5 w-5 text-gray-600/80" />
                                </div>
                                <Badge className="absolute -bottom-1 -right-1 text-[10px] h-4 px-1 bg-blue-500 text-white">v{Math.floor(Math.random() * 2)+2}</Badge>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-semibold">{review.name}</p>
                                <p className="text-xs text-muted-foreground">{review.date} | {review.purchase}</p>
                                <div className="flex items-center gap-0.5 mt-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                                ))}
                                </div>
                                <p className="text-sm mt-2 flex items-center gap-2">
                                    {review.comment}
                                    <Button variant="link" className="text-xs p-0 h-auto text-muted-foreground hover:text-primary hover:underline">
                                       <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>
                                        Translate
                                    </Button>
                                </p>
                                <div className="mt-3">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-xs h-8 rounded-full bg-secondary text-muted-foreground hover:bg-muted font-normal disabled:opacity-70"
                                  onClick={() => handleHelpfulClick(review.id)}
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

                    {isLoading && (
                        <div className="mt-8 text-center">
                           <LoadingSkeletons />
                        </div>
                    )}

                    {displayedReviews.length === 0 && !isLoading && (
                        <div className="text-center py-10 text-muted-foreground">
                            No reviews found for this filter.
                        </div>
                    )}
                </div>
            </div>
        </main>
        {showScrollTop && (
            <Button
                onClick={scrollToTop}
                className="fixed bottom-10 right-4 sm:right-6 h-12 w-12 rounded-full shadow-lg z-50"
                size="icon"
            >
                <ChevronUp className="h-6 w-6" />
            </Button>
        )}
    </div>
  );
}

    