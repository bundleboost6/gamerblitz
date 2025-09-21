
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { User, LogOut, UserCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

const HeaderAuth = ({ mobile = false }: { mobile?: boolean }) => {
    const [loginId, setLoginId] = useState<string | null>(null);
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setIsClient(true);
        const handleStorageChange = () => {
            setLoginId(localStorage.getItem('loginId'));
        };

        handleStorageChange(); // Initial check

        window.addEventListener('storage', handleStorageChange);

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

        if (isClient) {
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

    if (mobile) {
        if (isClient && loginId) {
            return (
                <>
                    <Link href="/account" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">My Account</Link>
                    <button onClick={handleLogout} className="text-left text-destructive p-2 rounded-md transition-colors hover:underline">Log out</button>
                </>
            );
        }
        return (
            <Link href="/login" className="text-muted-foreground hover:text-primary hover:underline p-2 rounded-md transition-colors">Login/Register</Link>
        );
    }


    if (isClient && loginId) {
        return (
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                     <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white">
                        <User className="mr-1.5 h-4 w-4" />
                        {getDisplayName()}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem onSelect={() => router.push('/account')} className="cursor-pointer">
                        <UserCircle className="mr-2 h-4 w-4" />
                        <span>My Account</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
             </DropdownMenu>
         );
     } 
     
     return (
        <Button asChild variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white">
          <Link href="/login">
            <User className="mr-1.5 h-4 w-4" />
            Account
          </Link>
        </Button>
     )
}

export default HeaderAuth;
