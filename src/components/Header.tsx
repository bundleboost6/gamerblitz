
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { User, LogOut, UserCircle, Settings, Menu, ChevronDown, Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Badge } from './ui/badge';

const GBLogo = () => (
    <div className="h-7 w-7 flex items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <span className="font-bold text-sm tracking-tighter">GB</span>
    </div>
)

const getStoredLoginId = () => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('loginId');
}

const Header = () => {
    const [loginId, setLoginId] = useState<string | null>(getStoredLoginId());
    const [currency, setCurrency] = useState('INR');
    const router = useRouter();

    useEffect(() => {
        const handleStorageChange = () => {
            setLoginId(getStoredLoginId());
        };

        window.addEventListener('storage', handleStorageChange);
        // Also check on mount in case the value was set in another tab
        setLoginId(getStoredLoginId());

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('loginId');
        localStorage.removeItem('userProfile');
        setLoginId(null);
        // Dispatch a storage event to notify other tabs/components
        window.dispatchEvent(new Event('storage'));
        router.push('/login');
    };

    const getDisplayName = () => {
        if (!loginId) return "Account";
        if (loginId === "Guest") return "Guest";

        if (typeof window !== 'undefined') {
            const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
            if (userProfile.name) return userProfile.name;
        }

        if (loginId.includes('@')) {
            return loginId.split('@')[0];
        }
        if (/^\d+$/.test(loginId) && loginId.length >= 4) {
             return `...${loginId.slice(-4)}`;
        }
        return loginId.substring(0,8);
    };

  return (
    <header className="bg-background border-b border-border font-body">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                <GBLogo />
                <div className="relative">
                    <span className="text-lg font-bold font-headline">GamerBlitz</span>
                    <Badge className="absolute -top-1.5 -right-7 text-[9px] px-1 py-0 scale-75 transform rotate-12">BETA</Badge>
                </div>
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-2">
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                     <Button variant="ghost" size="sm" className="text-foreground hover:bg-accent hover:text-accent-foreground">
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

             {loginId ? (
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                         <Button variant="ghost" size="sm" className="text-foreground hover:bg-accent hover:text-accent-foreground">
                            <User className="mr-1.5 h-4 w-4" />
                            {getDisplayName()}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onSelect={() => router.push('/account')} className="cursor-pointer">
                            <UserCircle className="mr-2 h-4 w-4" />
                            <span>My Account</span>
                        </DropdownMenuItem>
                         <DropdownMenuItem onSelect={() => router.push('/profile')} className="cursor-pointer">
                            <Settings className="mr-2 h-4 w-4" />
                            <span>Edit Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Log out</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                 </DropdownMenu>
             ) : (
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="text-foreground hover:bg-accent hover:text-accent-foreground">
                    <User className="mr-1.5 h-4 w-4" />
                    Account
                  </Button>
                </Link>
             )}
          </div>
          <div className="flex items-center gap-2 md:hidden">
             <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[280px]">
                    <SheetHeader>
                        <SheetTitle>
                             <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                                <GBLogo />
                                <div className="relative">
                                    <span className="text-lg font-bold font-headline">GamerBlitz</span>
                                    <Badge className="absolute -top-1.5 -right-7 text-[9px] px-1 py-0 scale-75 transform rotate-12">BETA</Badge>
                                </div>
                            </Link>
                        </SheetTitle>
                    </SheetHeader>
                    <nav className="mt-8 flex flex-col space-y-2">
                        {loginId ? (
                            <>
                                <Link href="/account" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">My Account</Link>
                                <Link href="/profile" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">Edit Profile</Link>
                                <button onClick={handleLogout} className="text-left text-destructive p-2 rounded-md transition-colors hover:underline">Log out</button>
                            </>
                        ) : (
                             <Link href="/login" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">Login/Register</Link>
                        )}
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
