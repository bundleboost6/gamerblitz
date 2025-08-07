
"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, Star, ThumbsUp, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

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
    'Will definitely be back for more.'
];

// Generate a large number of fake reviews
const generateFakeReviews = (count: number): Review[] => {
  const sampleReviews: Omit<Review, 'id' | 'date' | 'helpfulCount' | 'comment'>[] = [
    {
      avatar: 'https://placehold.co/40x40.png',
      dataAiHint: 'gamer avatar',
      purchase: 'Purchased 625 Diamond',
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
    date.setFullYear(2024); // Use a valid recent year
    reviews.push({
      ...sample,
      id: `U1068${(Math.random() * 10000000).toFixed(0)}${i}`,
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      helpfulCount: Math.floor(Math.random() * 2000),
      rating: Math.floor(Math.random() * 2) + 4, // 4 or 5 stars
      comment: sampleComments[Math.floor(Math.random() * sampleComments.length)],
    });
  }
  return reviews;
};

const allReviews = generateFakeReviews(523);
const REVIEWS_PER_PAGE = 10;

export default function ReviewsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(allReviews.length / REVIEWS_PER_PAGE);

  const paginatedReviews = allReviews.slice(
    (currentPage - 1) * REVIEWS_PER_PAGE,
    currentPage * REVIEWS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
    
    if (endPage - startPage + 1 < maxPagesToShow) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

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
         if (endPage < totalPages -1) {
             pageNumbers.push(<span key="end-ellipsis" className="px-2">...</span>);
         }
        pageNumbers.push(<Button key="last" variant="ghost" size="icon" onClick={() => handlePageChange(totalPages)} className="h-8 w-8 text-xs">{totalPages}</Button>);
    }


    return pageNumbers;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-background text-foreground pt-14 font-body">
        <div className="max-w-4xl mx-auto">
          <header className="flex items-center p-4 border-b border-border bg-background z-10 h-14">
            <Link href="/" className="flex items-center gap-2 text-primary">
              <ChevronLeft className="h-4 w-4" />
              <span className="text-xs font-medium">Back</span>
            </Link>
            <h1 className="text-base font-bold text-center flex-1 font-headline">User Reviews ({allReviews.length})</h1>
            <div className="w-12"></div>
          </header>

          <div className="p-4 sm:p-6 text-xs">
            <div className="space-y-4">
              {paginatedReviews.map((review) => (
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
      <Footer />
    </div>
  );
}

    