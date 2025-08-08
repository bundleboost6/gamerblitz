
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Instagram, Twitter, Youtube, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card text-card-foreground border-t border-border font-body">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-base font-bold font-headline">Diamond Dash</h3>
            <p className="text-xs text-muted-foreground mt-2">
              Your one-stop shop for game top-ups. Fast, secure, and reliable service.
            </p>
          </div>
          <div>
            <h4 className="font-semibold font-headline text-sm">Quick Links</h4>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li><Link href="/" className="text-muted-foreground hover:text-primary hover:underline">Home</Link></li>
              <li><Link href="/promotions" className="text-muted-foreground hover:text-primary hover:underline">Promotions</Link></li>
              <li><Link href="/support" className="text-muted-foreground hover:text-primary hover:underline">Support</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary hover:underline">FAQ</Link></li>
              <li><Link href="/how-to-recharge" className="text-muted-foreground hover:text-primary hover:underline">How to Recharge</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold font-headline text-sm">About</h4>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li><Link href="/about-us" className="text-muted-foreground hover:text-primary hover:underline">About Us</Link></li>
              <li><Link href="/career" className="text-muted-foreground hover:text-primary hover:underline">Careers</Link></li>
              <li><Link href="/affiliate" className="text-muted-foreground hover:text-primary hover:underline">Affiliate Program</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold font-headline text-sm">Legal</h4>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li><Link href="/terms-of-service" className="text-muted-foreground hover:text-primary hover:underline">Terms of Service</Link></li>
              <li><Link href="/privacy-policy" className="text-muted-foreground hover:text-primary hover:underline">Privacy Policy</Link></li>
              <li><Link href="/refund-policy" className="text-muted-foreground hover:text-primary hover:underline">Refund Policy</Link></li>
              <li><Link href="/disclaimer" className="text-muted-foreground hover:text-primary hover:underline">Disclaimer</Link></li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold font-headline text-sm">Follow Us</h4>
            <div className="flex items-center space-x-3 mt-3">
                <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Send className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Youtube className="h-5 w-5" /></Link>
            </div>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-semibold font-headline text-sm">Newsletter</h4>
            <p className="text-xs text-muted-foreground mt-3">Subscribe for updates and exclusive offers.</p>
            <div className="flex mt-2">
              <Input placeholder="Enter your email" className="flex-1 h-9 text-xs rounded-r-none focus-visible:ring-0 focus-visible:ring-offset-0" />
              <Button size="sm" className="text-xs rounded-l-none">Subscribe</Button>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Diamond Dash. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
