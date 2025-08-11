
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Phone, User, Star, Loader2, X } from 'lucide-react';
import Link from 'next/link';

const GBLogo = () => (
    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <span className="font-bold text-lg tracking-tighter">GB</span>
    </div>
)

const IndiaFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="24" height="16">
        <rect width="900" height="600" fill="#f93"/>
        <rect width="900" height="400" fill="#fff"/>
        <rect width="900" height="200" fill="#128807"/>
        <g transform="translate(450 300)">
            <circle r="90" fill="#008"/>
            <circle r="70" fill="#fff"/>
            <circle r="3.5" fill="#008"/>
            <g id="d">
                <g id="c">
                    <g id="b">
                        <g id="a" fill="#008">
                            <circle r="9" transform="rotate(7.5) translate(0 -90)"/>
                            <path d="m0 90v-5l-1.5-1z"/>
                        </g>
                        <use href="#a" transform="scale(-1 1)"/>
                    </g>
                    <use href="#b" transform="rotate(15)"/>
                </g>
                <use href="#c" transform="rotate(30)"/>
                <use href="#c" transform="rotate(60)"/>
            </g>
            <use href="#d" transform="rotate(120)"/>
            <use href="#d" transform="rotate(-120)"/>
        </g>
    </svg>
)

const LaurelWreath = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
        <path d="M50 90 C20 70, 20 30, 50 10" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M50 90 C80 70, 80 30, 50 10" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" transform="scale(-1, 1) translate(-100, 0)" />
        <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <line x1="50" y1="30" x2="35" y2="20" />
            <line x1="50" y1="40" x2="35" y2="30" />
            <line x1="50" y1="50" x2="35" y2="40" />
            <line x1="50" y1="60" x2="35" y2="50" />
            <line x1="50" y1="70" x2="35" y2="60" />
            <line x1="50" y1="80" x2="35" y2="70" />
            <line x1="50" y1="30" x2="65" y2="20" transform="scale(-1, 1) translate(-100, 0)" />
            <line x1="50" y1="40" x2="65" y2="30" transform="scale(-1, 1) translate(-100, 0)" />
            <line x1="50" y1="50" x2="65" y2="40" transform="scale(-1, 1) translate(-100, 0)" />
            <line x1="50" y1="60" x2="65" y2="50" transform="scale(-1, 1) translate(-100, 0)" />
            <line x1="50" y1="70" x2="65" y2="60" transform="scale(-1, 1) translate(-100, 0)" />
            <line x1="50" y1="80" x2="65" y2="70" transform="scale(-1, 1) translate(-100, 0)" />
        </g>
    </svg>
)

export default function LoginPage() {
  const router = useRouter();
  const [loginId, setLoginId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGuestLoading, setIsGuestLoading] = useState(false);

  const redirectToDestination = () => {
    const redirectUrl = localStorage.getItem('redirectAfterLogin');
    if (redirectUrl) {
      localStorage.removeItem('redirectAfterLogin');
      router.replace(redirectUrl);
    } else {
      router.replace('/');
    }
  };

  const handleContinue = () => {
    setIsLoading(true);
    setTimeout(() => {
        if (typeof window !== 'undefined') {
            const isNewUser = !localStorage.getItem('hasVisited');
            localStorage.setItem('loginId', loginId);
            if(isNewUser) {
                localStorage.setItem('hasVisited', 'true');
                localStorage.setItem('coupon', 'new-user-10-off');
            }
        }
        redirectToDestination();
        setIsLoading(false);
    }, 1000);
  };
  
  const handleFormSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if(loginId && !isLoading) {
          handleContinue();
      }
  }

  const handleGuestLogin = () => {
    setIsGuestLoading(true);
    setTimeout(() => {
        if (typeof window !== 'undefined') {
            const isNewUser = !localStorage.getItem('hasVisited');
            localStorage.setItem('loginId', 'Guest');
             if(isNewUser) {
                localStorage.setItem('hasVisited', 'true');
                localStorage.setItem('coupon', 'new-user-10-off');
            }
        }
        redirectToDestination();
        setIsGuestLoading(false);
    }, 1000);
  };

  const isEmail = loginId.includes('@') || !/^\d*$/.test(loginId);
  const isPhone = /^\d+$/.test(loginId);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 font-body relative overflow-hidden">
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <span className="text-9xl font-extrabold text-gray-500/10 dark:text-gray-500/5 -rotate-45 select-none whitespace-nowrap font-headline">
            GameBlitz
        </span>
      </div>
      <div className="relative z-10 w-full max-w-sm p-4">
      <Button variant="ghost" size="icon" onClick={() => router.back()} className="absolute top-0 right-0 h-12 w-12">
        <X className="h-7 w-7" />
      </Button>
        <div className="flex flex-col items-center text-center mb-8">
            <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                <GBLogo />
            </Link>
            <h1 className="text-2xl font-bold font-headline mt-4">Welcome to GameBlitz</h1>
            <p className="text-sm text-muted-foreground mt-1">Sign in to continue</p>
        </div>
        
        <form onSubmit={handleFormSubmit}>
            <div className="space-y-4">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        {isEmail && !isPhone ? <Mail className="h-4 w-4 text-muted-foreground" /> : <Phone className="h-4 w-4 text-muted-foreground" />}
                    </div>
                     {isPhone && (
                        <div className="absolute inset-y-0 left-10 flex items-center gap-1.5 text-sm">
                           <IndiaFlagIcon />
                           <span>+91</span>
                           <div className="h-4 w-px bg-border"></div>
                        </div>
                    )}
                    <Input
                        type="text"
                        placeholder="Enter email or phone number"
                        className={`text-sm ${isEmail && !isPhone ? 'pl-10' : isPhone ? 'pl-[92px]' : 'pl-10'}`}
                        value={loginId}
                        onChange={(e) => setLoginId(e.target.value)}
                        required
                    />
                </div>

                <Button type="submit" className="w-full font-bold" disabled={!loginId || isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Continue
                </Button>
            </div>
        </form>

        <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                Or
                </span>
            </div>
        </div>

        <Button variant="outline" className="w-full" onClick={handleGuestLogin} disabled={isGuestLoading}>
            {isGuestLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <User className="mr-2 h-4 w-4" />
            )}
            Continue as Guest
        </Button>

        <div className="mt-8 py-4">
            <div className="flex items-center justify-center gap-4 text-muted-foreground">
                <LaurelWreath className="w-8 h-8 opacity-50 flex-shrink-0" />
                <div className="flex items-center justify-around flex-1 text-center text-xs gap-2">
                    <div className="flex-1">
                        <p className="font-bold text-sm text-foreground flex items-center justify-center gap-1"><Star className="w-4 h-4 text-green-500 fill-green-500"/> 4.9</p>
                        <p>Trustpilot 10K+ Reviews</p>
                    </div>
                    <div className="h-8 w-px bg-border"></div>
                    <div className="flex-1">
                        <p className="font-bold text-sm text-foreground">25%</p>
                        <p>Up to 25% OFF</p>
                    </div>
                    <div className="h-8 w-px bg-border"></div>
                     <div className="flex-1">
                        <p className="font-bold text-sm text-foreground">3M+</p>
                        <p>Gamers' Choice</p>
                    </div>
                </div>
                <LaurelWreath className="w-8 h-8 opacity-50 flex-shrink-0" />
            </div>
        </div>

      </div>
      <footer className="absolute bottom-4 text-xs text-muted-foreground text-center z-10">
        By continuing, you agree to our cookie policy, <br />
        <Link href="/terms-of-service" className="underline hover:text-primary">Terms of Service</Link> & <Link href="/privacy-policy" className="underline hover:text-primary">Privacy Policy</Link>
      </footer>
    </div>
  );
}
