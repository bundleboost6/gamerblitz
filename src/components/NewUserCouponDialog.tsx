
"use client";

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import { X } from 'lucide-react';

const Countdown = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date("2025-12-31T23:59:59") - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents: any[] = [];

  Object.keys(timeLeft).forEach((interval) => {
    if (!timeLeft[interval as keyof typeof timeLeft]) {
      return;
    }
    timerComponents.push(
      <span key={interval} className="bg-white text-black text-lg font-bold px-2 py-1 rounded-md">
        {String(timeLeft[interval as keyof typeof timeLeft]).padStart(2, '0')}
      </span>
    );
  });

  return (
    <div className="flex items-center gap-1.5">
      {timerComponents.length ? (
          <>
            {timerComponents[0]}<span className="text-white">:</span>
            {timerComponents[1]}<span className="text-white">:</span>
            {timerComponents[2]}
          </>
      ) : (
        <span>Time's up!</span>
      )}
    </div>
  );
};


export const NewUserCouponDialog = ({ open, onOpenChange, onCollect }: { open: boolean, onOpenChange: (open: boolean) => void, onCollect: () => void }) => {
  
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm font-body p-0 bg-transparent border-none shadow-none">
        <DialogTitle className="sr-only">New User Coupon</DialogTitle>
        <div className="relative bg-yellow-400 rounded-2xl p-1 overflow-hidden">
            <div className="bg-white rounded-xl">
                 <div className="p-4 relative">
                    <div className="flex justify-between items-start">
                        <div>
                             <h3 className="font-bold text-xl text-orange-500">10% OFF <span className="text-sm text-muted-foreground font-normal">(Up to ₹100.00)</span></h3>
                             <p className="text-xs text-muted-foreground mt-0.5">Valid for orders over ₹50.00</p>
                        </div>
                        <Image src="https://bricktanks.co.uk/cdn/shop/articles/10-discount-code-up-running-again-791248_1296x.jpg?v=1594940971" alt="Coupon" width={80} height={80} className="w-20 h-auto -mt-8" data-ai-hint="gift box discount" />
                    </div>
                     <p className="text-base font-bold mt-2 text-foreground">New User 10% OFF Coupon</p>
                    <p className="text-xs text-muted-foreground mt-2">Expires in 9 days</p>
                </div>
            </div>
            <div className="text-center py-3">
                <div className="flex items-center justify-center gap-2">
                     <p className="text-sm text-white font-semibold">Countdown</p>
                    <Countdown />
                </div>
            </div>
        </div>
        <div className="text-center text-sm text-white mt-4">Sign up to get Coupon</div>
        <Button onClick={onCollect} className="w-full mt-2 bg-black text-white hover:bg-gray-800 h-12 text-base font-bold rounded-full">
            Collect Coupon
        </Button>

         <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => onOpenChange(false)} 
            className="absolute -bottom-12 left-1/2 -translate-x-1/2 rounded-full bg-white/20 text-white hover:bg-white/30 h-8 w-8"
        >
            <X className="h-5 w-5"/>
        </Button>
      </DialogContent>
    </Dialog>
  );
};
