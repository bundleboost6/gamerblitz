import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-background text-foreground pt-14 font-body">
        <div className="max-w-4xl mx-auto">
          <header className="flex items-center p-4 border-b border-border bg-background z-10 h-14">
              <Link href="/" className="flex items-center gap-2 text-primary hover:underline">
                  <ChevronLeft className="h-4 w-4" />
                  <span className="text-xs font-medium">Back</span>
              </Link>
              <h1 className="text-base font-bold text-center flex-1 font-headline">About Us</h1>
              <div className="w-12"></div>
          </header>
          <div className="p-4 sm:p-6 space-y-4 text-xs text-muted-foreground">
              <p>Diamond Dash is your one-stop shop for game top-ups. We provide a fast, secure, and reliable service for all your gaming needs.</p>
              <p>Our mission is to make it easy and affordable for gamers to get the most out of their favorite games. We are passionate about gaming and committed to providing the best possible experience for our customers.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
