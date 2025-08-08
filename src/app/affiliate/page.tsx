import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function Affiliate() {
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
              <h1 className="text-base font-bold text-center flex-1 font-headline">Affiliate Program</h1>
              <div className="w-12"></div>
          </header>
          <div className="p-4 sm:p-6 space-y-4 text-xs text-muted-foreground">
              <p>Join the Diamond Dash affiliate program and earn commissions by promoting our services. Our program is free to join, easy to sign up, and requires no technical knowledge.</p>
              <h2 className="text-sm font-bold text-foreground font-headline pt-2">How It Works</h2>
              <p>When you join our affiliate program, you will be supplied with a range of banners and textual links that you place within your site. When a user clicks on one of your links, they will be brought to our website and their activity will be tracked by our affiliate software. You will earn a commission based on their purchase.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
