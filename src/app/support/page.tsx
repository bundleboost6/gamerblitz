
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function Support() {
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
              <h1 className="text-base font-bold text-center flex-1 font-headline">Support</h1>
              <div className="w-12"></div>
          </header>
          <div className="p-4 sm:p-6 space-y-4 text-xs text-muted-foreground">
              <p>If you have any questions or need assistance, please do not hesitate to contact our support team. We are available 24/7 to help you with any issues you may have.</p>
              <p>You can reach us via email at <a href="mailto:support@diamonddash.com" className="text-primary hover:underline">support@diamonddash.com</a> or through our live chat feature on the website.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
