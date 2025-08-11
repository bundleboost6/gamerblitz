
"use client";

import { useState, useEffect, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Copy, Facebook, MessageCircle, Twitter } from "lucide-react";
import Link from 'next/link';
import { ScrollArea } from './ui/scroll-area';

const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_303_3)">
            <path d="M20.3102 3.68281C18.9102 2.82281 17.3402 2.24281 15.6802 2.00281C15.6102 2.00281 15.5302 2.02281 15.4702 2.06281C15.4102 2.10281 15.3702 2.16281 15.3602 2.23281L15.0102 4.41281C13.2402 3.82281 11.4102 3.82281 9.64016 4.41281L9.29016 2.23281C9.28016 2.16281 9.24016 2.10281 9.18016 2.06281C9.12016 2.02281 9.04016 2.00281 8.97016 2.00281C7.31016 2.24281 5.74016 2.82281 4.34016 3.68281C4.30016 3.70281 4.27016 3.74281 4.26016 3.78281C4.25016 3.82281 4.25016 3.86281 4.27016 3.90281C1.29016 8.33281 0.220156 12.6328 0.810156 16.8128C0.820156 16.8928 0.860156 16.9628 0.920156 17.0128C0.980156 17.0628 1.06016 17.0928 1.14016 17.0928C2.98016 18.0028 4.78016 18.5728 6.54016 18.7728L6.96016 16.7328C6.97016 16.6628 7.01016 16.6028 7.07016 16.5628C7.13016 16.5228 7.21016 16.5028 7.28016 16.5128C8.36016 16.8328 9.47016 17.0228 10.6002 17.0828C10.6302 17.2028 10.6502 17.3228 10.6802 17.4328L10.6202 17.4528C9.57016 17.3928 8.54016 17.2228 7.55016 16.9328L7.13016 18.9728C7.11016 19.0528 7.14016 19.1328 7.19016 19.1928C7.24016 19.2528 7.31016 19.2928 7.39016 19.2928C8.83016 19.7828 10.3302 20.0828 11.8502 20.1928C11.9002 20.1928 11.9502 20.1928 12.0002 20.1928C12.0502 20.1928 12.1002 20.1928 12.1502 20.1928C13.6702 20.0828 15.1702 19.7828 16.6102 19.2928C16.6902 19.2928 16.7602 19.2528 16.8102 19.1928C16.8602 19.1328 16.8902 19.0528 16.8702 18.9728L16.4502 16.9328C15.4602 17.2228 14.4302 17.3928 13.3802 17.4528L13.3202 17.4328C13.3502 17.3228 13.3702 17.2028 13.4002 17.0828C14.5302 17.0228 15.6402 16.8328 16.7202 16.5128C16.7902 16.5028 16.8702 16.5228 16.9302 16.5628C16.9902 16.6028 17.0302 16.6628 17.0402 16.7328L17.4602 18.7728C19.2202 18.5728 21.0202 18.0028 22.8602 17.0928C22.9402 17.0928 23.0202 17.0628 23.0802 17.0128C23.1402 16.9628 23.1802 16.8928 23.1902 16.8128C23.7802 12.6328 22.7102 8.33281 19.7302 3.90281C19.7502 3.86281 19.7502 3.82281 19.7402 3.78281C19.7302 3.74281 19.7002 3.70281 19.6602 3.68281L20.3102 3.68281ZM8.02016 14.1228C7.10016 14.1228 6.35016 13.2728 6.35016 12.2228C6.35016 11.1728 7.10016 10.3228 8.02016 10.3228C8.95016 10.3228 9.69016 11.1728 9.69016 12.2228C9.69016 13.2728 8.95016 14.1228 8.02016 14.1228ZM16.6302 14.1228C15.7102 14.1228 14.9602 13.2728 14.9602 12.2228C14.9602 11.1728 15.7102 10.3228 16.6302 10.3228C17.5602 10.3228 18.3002 11.1728 18.3002 12.2228C18.3002 13.2728 17.5502 14.1228 16.6302 14.1228Z" fill="#5865F2"/>
        </g>
        <defs>
            <clipPath id="clip0_303_3">
                <rect width="24" height="24" fill="white"/>
            </clipPath>
        </defs>
    </svg>
)

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="20" fill="#25D366"/>
        <path d="M29.5625 10.4375C26.5417 7.41667 22.4271 5.83334 18.3333 5.83334C10.0208 5.83334 3.33331 12.5208 3.33331 20.8333C3.33331 23.3646 4.02081 25.8021 5.25002 27.9375L3.75001 34.1667L10.1979 32.7083C12.2291 33.7917 14.7083 34.375 17.2916 34.375H17.3333C25.625 34.375 32.3333 27.6875 32.3333 19.375C32.3333 15.2813 30.75 11.1667 27.7291 8.14584L29.5625 10.4375ZM17.3333 31.875C15.0833 31.875 12.875 31.2917 10.9583 30.2292L10.4583 29.9375L5.62502 31.0208L6.72915 26.3438L6.41665 25.8229C5.22915 23.8333 4.62498 21.4375 4.62498 19.375C4.62498 13.2917 9.41665 8.5 15.5 8.5C18.4583 8.5 21.1666 9.64584 23.2708 11.75C25.375 13.8542 26.5 16.5417 26.5 19.375C26.5208 25.4583 21.7291 30.25 15.6458 30.25L17.3333 31.875Z" fill="white"/>
        <path d="M22.7709 19.5208C22.4792 19.3542 20.875 18.5417 20.6042 18.4375C20.3334 18.3333 20.1459 18.2917 19.9584 18.5625C19.7709 18.8333 19.1875 19.5208 19.0209 19.7083C18.8542 19.8958 18.6875 19.9167 18.3959 19.75C18.1042 19.5833 17.0834 19.25 15.875 18.1667C14.9167 17.3125 14.25 16.2708 14.0625 15.9792C13.875 15.6875 14.0105 15.5313 14.1667 15.375C14.2917 15.25 14.4584 15.0417 14.6042 14.875C14.75 14.7083 14.8125 14.5833 14.9167 14.375C15.0209 14.1667 14.9792 14.0208 14.9167 13.8542C14.8542 13.6875 14.3125 12.3333 14.1042 11.8125C13.8959 11.3125 13.6875 11.375 13.5313 11.375C13.375 11.375 13.1875 11.375 13 11.375C12.8125 11.375 12.5417 11.4375 12.3125 11.6875C12.0834 11.9375 11.4375 12.5208 11.4375 13.7292C11.4375 14.9375 12.3334 16.0833 12.4792 16.2708C12.625 16.4583 14.2917 18.9792 16.7709 20.0208C17.4063 20.2813 17.9167 20.4271 18.3125 20.5417C18.9584 20.7292 19.4792 20.6875 19.8959 20.6042C20.375 20.5 21.625 19.8333 21.8542 19.1875C22.0834 18.5417 22.0834 18.0208 22.0209 17.8958C21.9584 17.7708 21.7709 17.7083 21.4792 17.5417L22.7709 19.5208Z" fill="white"/>
    </svg>
)

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} width="40" height="40" viewBox="0 0 1200 1227" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6904H306.615L610.112 523.515L657.58 591.409L1079.22 1160.31H916.611L569.165 687.854V687.828Z" fill="black"/>
    </svg>
)


export const InviteFriendsDialog = ({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) => {
  const [link] = useState('https://gamerblitz.store/top-up/free');
  const shareText = "Check out this awesome site!";
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        const viewport = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTo({ top: 100, behavior: 'smooth' });
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [open]);


  const copyLink = () => {
    navigator.clipboard.writeText(link);
    // You can add a toast notification here to confirm the copy
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] font-body p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle className="text-center font-bold text-base">Invite Friends</DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[450px]" ref={scrollAreaRef}>
        <div className="p-4 sm:p-6 space-y-6">
            <div className="text-center">
                <p className="text-sm font-semibold text-muted-foreground">Reward Claim Progress</p>
                <div className="mt-4 bg-yellow-100/50 border border-yellow-200/80 rounded-xl p-4 flex justify-around items-center relative">
                   <div className="absolute w-2/3 h-px bg-yellow-300/80 border-t border-dashed border-yellow-400 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{transform: "translateX(-50%) translateY(-50%)"}}></div>
                   <div className="flex flex-col items-center z-10">
                        <div className="h-16 w-16 rounded-full border-2 border-dashed border-yellow-400 flex items-center justify-center bg-background">
                            <span className="text-2xl font-bold text-yellow-500">?</span>
                        </div>
                        <p className="text-xs font-bold mt-2">to be claimed</p>
                        <p className="text-sm font-bold text-orange-500 mt-1">10% OFF</p>
                   </div>
                   <div className="flex flex-col items-center z-10">
                        <div className="h-16 w-16 rounded-full border-2 border-dashed border-yellow-400 flex items-center justify-center bg-background">
                             <span className="text-2xl font-bold text-yellow-500">?</span>
                        </div>
                        <p className="text-xs font-bold mt-2">to be claimed</p>
                        <p className="text-sm font-bold text-orange-500 mt-1">10% OFF</p>
                   </div>
                   <div className="flex flex-col items-center z-10">
                        <div className="h-16 w-16 rounded-full border-2 border-dashed border-yellow-400 flex items-center justify-center bg-background">
                            <span className="text-2xl font-bold text-yellow-500">?</span>
                        </div>
                        <p className="text-xs font-bold mt-2">to be claimed</p>
                        <p className="text-sm font-bold text-orange-500 mt-1">10% OFF</p>
                   </div>
                </div>
            </div>

            <div>
                <p className="text-sm font-semibold text-muted-foreground text-center mb-4">Share to</p>
                <div className="flex justify-around">
                    <Link href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(link)}&text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 cursor-pointer">
                        <XIcon className="h-10 w-10"/>
                        <p className="text-xs">X</p>
                    </Link>
                     <Link href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 cursor-pointer">
                        <div className="h-10 w-10 rounded-full bg-[#1877F2] flex items-center justify-center">
                            <Facebook className="text-white"/>
                        </div>
                        <p className="text-xs">Facebook</p>
                    </Link>
                     <Link href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + link)}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 cursor-pointer">
                        <WhatsAppIcon />
                        <p className="text-xs">WhatsApp</p>
                    </Link>
                     <div className="flex flex-col items-center gap-2 cursor-pointer opacity-50">
                        <DiscordIcon />
                        <p className="text-xs">Discord</p>
                    </div>
                </div>
            </div>

            <div className="space-y-3">
                 <div className="flex">
                    <Input value={link} readOnly className="rounded-r-none text-xs" />
                    <Button onClick={copyLink} className="rounded-l-none" size="sm">
                        <Copy className="h-4 w-4 mr-2" />
                        Copy Link
                    </Button>
                </div>
                <div className="flex items-center space-x-2">
                    <Checkbox id="short-link" />
                    <label
                        htmlFor="short-link"
                        className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Share with a shorter link
                    </label>
                </div>
            </div>

            <div className="space-y-2 text-xs text-muted-foreground">
                <h4 className="font-bold text-sm text-foreground">Rules:</h4>
                <ol className="list-decimal list-inside space-y-2">
                    <li>After successfully inviting a friend to register on GamerBlitz, both the inviter and the newly registered user can receive a 10% OFF Free Fire top-up coupon, with a maximum discount of ₹100.</li>
                    <li>For each new user invited to register, the inviter can receive a 10% OFF Free Fire top-up coupon, for up to 3 times.</li>
                    <li>The new user invited needs to be a new GamerBlitz user and that new user's Free Fire ID has not yet been recharged at GamerBlitz.</li>
                </ol>
            </div>
        </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
    
