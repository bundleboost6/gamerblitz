
"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ChevronLeft, Star, ThumbsUp, ChevronRight, ChevronUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

// Types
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
    'Will definitely be back for more.',
    'Lol',
    'Bzjz'
];

// Generate a large number of fake reviews
const generateFakeReviews = (count: number): Review[] => {
  const sampleReviews: Omit<Review, 'id' | 'date' | 'helpfulCount' | 'comment'>[] = [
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
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      helpfulCount: Math.floor(Math.random() * 2000),
      rating: randomRating,
      comment: '',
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
  const [currentPage, setCurrentPage] = useState(1);
  const [allReviews, setAllReviews] = useState<Review[]>([]);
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

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const filteredReviews = useMemo(() => {
    if (filter === 'all') {
      return allReviews;
    }
    return allReviews.filter(review => review.rating === parseInt(filter));
  }, [allReviews, filter]);

  const totalPages = Math.ceil(filteredReviews.length / REVIEWS_PER_PAGE);

  const paginatedReviews = filteredReviews.slice(
    (currentPage - 1) * REVIEWS_PER_PAGE,
    currentPage * REVIEWS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleFilterChange = (value: string) => {
    setFilter(value);
    setCurrentPage(1); // Reset to first page when filter changes
  }
  
  const handleHelpfulClick = (reviewId: string) => {
    if (clickedHelpful.includes(reviewId)) return;

    setAllReviews(prevReviews => 
      prevReviews.map(review => 
        review.id === reviewId 
          ? { ...review, helpfulCount: review.helpfulCount + 1 }
          : review
      )
    );
    setClickedHelpful(prevClicked => [...prevClicked, reviewId]);
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
    
    if (endPage - startPage + 1 < maxPagesToShow) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }
    
    if (totalPages <= 1) return null;

    if (startPage > 1) {
        pageNumbers.push(<Button key="first" variant="ghost" size="icon" onClick={() => handlePageChange(1)} className="h-8 w-8 text-xs">1</Button>);
        if (startPage > 2) {
            pageNumbers.push(<span key="start-ellipsis" className="px-2">...</span>);
        }
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(
        <Button
          key={i}
          onClick={() => handlePageChange(i)}
          variant={currentPage === i ? 'default' : 'ghost'}
          size="icon"
          className="h-8 w-8 text-xs"
        >
          {i}
        </Button>
      );
    }
    
    if (endPage < totalPages) {
         if (endPage < totalPages - 1) {
             pageNumbers.push(<span key="end-ellipsis" className="px-2">...</span>);
         }
        pageNumbers.push(<Button key="last" variant="ghost" size="icon" onClick={() => handlePageChange(totalPages)} className="h-8 w-8 text-xs">{totalPages}</Button>);
    }


    return pageNumbers;
  };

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
                    {paginatedReviews.map((review) => (
                        <Card key={review.id} className="bg-transparent shadow-none border-0 p-0">
                        <CardContent className="p-0">
                            <div className="flex items-start gap-3">
                            <div className="relative">
                                <Image src={review.avatar} alt={review.id} width={40} height={40} className="rounded-full" data-ai-hint={review.dataAiHint} />
                                <Badge className="absolute -bottom-1 -right-1 text-[10px] h-4 px-1 bg-blue-500 text-white">v{Math.floor(Math.random() * 2)+2}</Badge>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-semibold">{review.id}</p>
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

                    <div className="mt-8 flex justify-center items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 px-3 text-xs"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        <ChevronLeft className="h-3 w-3 mr-1" />
                        Previous
                    </Button>
                    {renderPageNumbers()}
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 px-3 text-xs"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                        <ChevronRight className="h-3 w-3 ml-1" />
                    </Button>
                    </div>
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
