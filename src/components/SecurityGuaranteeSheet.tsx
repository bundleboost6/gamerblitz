
"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { DialogTitle } from "@radix-ui/react-dialog";

const SecurityGuaranteeItem = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="flex items-start gap-3">
        <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
        <div>
            <h4 className="font-bold text-foreground">{title}</h4>
            <div className="text-sm text-muted-foreground mt-1 space-y-1">
                {children}
            </div>
        </div>
    </div>
);

const GBLogo = () => (
    <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-white text-teal-500">
        <span className="font-bold text-base tracking-tighter">GB</span>
    </div>
)


export const SecurityGuaranteeSheet = ({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) => {
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent side="bottom" className="rounded-t-2xl p-0 max-w-2xl mx-auto font-body">
                <DialogTitle className="sr-only">GamerBlitz Security Guarantee</DialogTitle>
                <div className="relative">
                    <div className="bg-teal-500 text-white p-6 rounded-t-2xl overflow-hidden">
                        <div className="absolute -right-12 -top-8 w-48 h-48 opacity-20">
                            <ShieldCheck className="w-full h-full" />
                        </div>
                        <div className="relative z-10 flex items-center gap-3">
                            <GBLogo />
                            <div>
                                <h3 className="text-xl font-bold font-headline">GamerBlitz</h3>
                                <p className="text-base font-semibold">Secure Your Data and Transactions</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    <SecurityGuaranteeItem title="Information Security">
                        <p>Data Security: All information you submit will be encrypted, ensuring your personal information stays private.</p>
                    </SecurityGuaranteeItem>
                     <SecurityGuaranteeItem title="Transaction Experience">
                        <p>Professional Seller: Wealth of experience in the top-up transaction with fast and safe delivery.</p>
                        <p>24/7 Support: Contact us anytime for prompt assistance.</p>
                    </SecurityGuaranteeItem>
                     <SecurityGuaranteeItem title="Hassle free transaction">
                        <p>Full refund and compensation for platform-caused losses: late delivery, recharge errors and account loss. 
                            <Link href="/refund-policy" className="text-primary hover:underline ml-1" onClick={() => onOpenChange(false)}>
                                Compensation Policy &gt;
                            </Link>
                        </p>
                    </SecurityGuaranteeItem>
                </div>

                <div className="p-4 border-t">
                     <Button className="w-full" onClick={() => onOpenChange(false)}>Got it</Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
