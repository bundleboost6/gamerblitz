
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"
import { Globe, ChevronDown, Github } from 'lucide-react';


const FacebookIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="social-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor: 'hsl(var(--primary))'}} />
                <stop offset="100%" style={{stopColor: 'hsl(var(--destructive))'}} />
            </linearGradient>
        </defs>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="url(#social-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
);

const InstagramIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="social-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor: 'hsl(var(--primary))'}} />
                <stop offset="100%" style={{stopColor: 'hsl(var(--destructive))'}} />
            </linearGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="url(#social-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="url(#social-gradient)" strokeWidth="2" fill="none" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="url(#social-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
);

const TwitterIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="social-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor: 'hsl(var(--primary))'}} />
                <stop offset="100%" style={{stopColor: 'hsl(var(--destructive))'}} />
            </linearGradient>
        </defs>
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" stroke="url(#social-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
);

const SendIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="social-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor: 'hsl(var(--primary))'}} />
                <stop offset="100%" style={{stopColor: 'hsl(var(--destructive))'}} />
            </linearGradient>
        </defs>
        <line x1="22" y1="2" x2="11" y2="13" stroke="url(#social-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <polygon points="22 2 15 22 11 13 2 9 22 2" stroke="url(#social-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
);

const YoutubeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="social-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor: 'hsl(var(--primary))'}} />
                <stop offset="100%" style={{stopColor: 'hsl(var(--destructive))'}} />
            </linearGradient>
        </defs>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 11.75a29 29 0 0 0-.46-5.33z" stroke="url(#social-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" stroke="url(#social-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
);


const Footer = () => {
  const [currency, setCurrency] = useState('INR');
  
  return (
    <footer className="bg-card text-card-foreground border-t border-border font-body">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-base font-bold font-headline">GamerBlitz</h3>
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
              <li><Link href="/contact-us" className="text-muted-foreground hover:text-primary hover:underline">Contact Us</Link></li>
              <li><Link href="/login" className="text-muted-foreground hover:text-primary hover:underline">Login/Register</Link></li>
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
                <Link href="#" className="text-muted-foreground hover:opacity-80 transition-opacity"><FacebookIcon /></Link>
                <Link href="#" className="text-muted-foreground hover:opacity-80 transition-opacity"><InstagramIcon /></Link>
                <Link href="#" className="text-muted-foreground hover:opacity-80 transition-opacity"><TwitterIcon /></Link>
                <Link href="#" className="text-muted-foreground hover:opacity-80 transition-opacity"><SendIcon /></Link>
                <Link href="#" className="text-muted-foreground hover:opacity-80 transition-opacity"><YoutubeIcon /></Link>
                <Link href="https://github.com/bundleboost6/bgmiuc" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Github className="w-5 h-5" />
                </Link>
            </div>
             <div className="mt-4">
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                         <Button variant="outline" size="sm" className="text-foreground hover:bg-accent hover:text-accent-foreground text-xs w-full justify-start">
                            <Globe className="mr-1.5 h-3.5 w-3.5" />
                            {currency}
                            <ChevronDown className="ml-auto h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuRadioGroup value={currency} onValueChange={setCurrency}>
                            <DropdownMenuRadioItem value="INR">INR (₹)</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="USD">USD ($)</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="EUR">EUR (€)</DropdownMenuRadioItem>
                        </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                 </DropdownMenu>
            </div>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-semibold font-headline text-sm">Newsletter</h4>
            <p className="text-xs text-muted-foreground mt-3">Subscribe for updates and exclusive offers.</p>
            <form className="flex mt-2" onSubmit={(e) => { e.preventDefault(); /* Handle submission */ }}>
              <Input placeholder="Enter your email" className="flex-1 h-9 text-xs rounded-r-none focus-visible:ring-0 focus-visible:ring-offset-0" type="email" required />
              <Button type="submit" size="sm" className="text-xs rounded-l-none">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} GamerBlitz. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
