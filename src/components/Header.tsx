
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, ChevronDown, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import HeaderAuth from './HeaderAuth';


const GBLogo = () => (
    <div className="h-6 w-6 flex items-center justify-center rounded-md bg-primary text-primary-foreground">
        <span className="font-bold text-xs tracking-tighter">GB</span>
    </div>
)

const Header = ({ sticky = false }: { sticky?: boolean }) => {
    const [currency, setCurrency] = useState('INR');

  return (
    <header className={cn(
        "bg-black border-b border-border/20 font-body text-white",
        sticky && "sticky top-0 z-50"
    )}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-10">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 text-white hover:text-primary transition-colors">
                <GBLogo />
                <div className="relative">
                    <span className="text-sm font-bold font-headline">GamerBlitz</span>
                    <Badge className="absolute -top-1.5 -right-7 text-[9px] px-1 py-0 scale-75 transform rotate-12">BETA</Badge>
                </div>
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-2">
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                     <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white">
                        <Globe className="mr-1.5 h-4 w-4" />
                        {currency}
                        <ChevronDown className="ml-1 h-4 w-4" />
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

             <HeaderAuth />

          </div>
          <div className="flex items-center gap-2 md:hidden">
             <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-primary hover:bg-white/10">
                        <Menu className="h-5 w-5" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[280px]">
                    <SheetHeader>
                        <SheetTitle>
                             <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                                <GBLogo />
                                <div className="relative">
                                    <span className="text-sm font-bold font-headline">GamerBlitz</span>
                                    <Badge className="absolute -top-1.5 -right-7 text-[9px] px-1 py-0 scale-75 transform rotate-12">BETA</Badge>
                                </div>
                            </Link>
                        </SheetTitle>
                    </SheetHeader>
                    <nav className="mt-8 flex flex-col space-y-2">
                        <HeaderAuth mobile />
                        <hr className="my-2" />
                         <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="justify-start p-2 text-muted-foreground hover:text-primary hover:underline">
                                    <Globe className="mr-2 h-4 w-4" />
                                    <span>{currency}</span>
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
                        <Link href="/" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">Home</Link>
                        <Link href="/promotions" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">Promotions</Link>
                        <Link href="/support" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">Support</Link>
                        <Link href="/faq" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">FAQ</Link>
                        <Link href="/how-to-recharge" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">How to Recharge</Link>
                        <Link href="/contact-us" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">Contact Us</Link>
                    </nav>
                </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
