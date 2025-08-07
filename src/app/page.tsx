"use client";

import { useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Gem, User } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

// Types
type DiamondPack = {
  id: number;
  diamonds: number;
  bonus: number;
  price: number;
};

type PaymentMethod = {
  id: string;
  name: string;
  icon: React.ReactNode;
};

// Mock Data
const diamondPacks: DiamondPack[] = [
  { id: 1, diamonds: 100, bonus: 10, price: 0.99 },
  { id: 2, diamonds: 310, bonus: 31, price: 2.99 },
  { id: 3, diamonds: 520, bonus: 52, price: 4.99 },
  { id: 4, diamonds: 1060, bonus: 106, price: 9.99 },
  { id: 5, diamonds: 2180, bonus: 218, price: 19.99 },
  { id: 6, diamonds: 5600, bonus: 560, price: 49.99 },
];

const paymentMethods: PaymentMethod[] = [
    { id: 'cc', name: 'Credit Card', icon: <CreditCard className="h-8 w-8" /> },
    { id: 'paypal', name: 'PayPal', icon: <svg className="h-8 w-8" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>PayPal</title><path d="M7.076 21.337H2.478l.172-1.036v.001L4.752 8.122h4.414c0-.001.034-.216.084-.429l.832-5.001c.066-.39.43-.681.829-.681h3.334c.39 0 .74.27.828.653l2.256 13.582c.033.201.049.405.049.612 0 .613-.497 1.11-1.11 1.11H8.188c-.391 0-.741-.271-.829-.654l-.44-2.643c-.023-.134-.144-.229-.282-.229h-2.18c.002.001-.17.99-.17 1.035v.001c0 .612-.496 1.11-1.11 1.11zM16.423 8.122l-1.39-8.35h-3.334c-.39 0-.74.27-.828.653l-.832 5.001c-.053.224-.086.442-.086.442s-.007.046-.011.069l-.172 1.036h3.427l.172-1.036v-.001s.005-.034.01-.05c.03-.17.06-.336.086-.499l.282-1.692c.065-.39.43-.681.828-.681h2.24c.398 0 .75.278.832.665z" fill="currentColor"/></svg> },
    { id: 'gpay', name: 'Google Pay', icon: <svg className="h-8 w-8" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Google Pay</title><path d="M20.673 9.722c0-1.32-.213-2.64-.638-3.894h-3.417v2.483h1.964c.224.78.337 1.583.337 2.41 0 .84-.113 1.644-.337 2.422h-1.964v2.484h3.417c.425-1.254.638-2.574.638-3.894zM16.618.001v4.385h-3.88c.675 1.11 1.013 2.39 1.013 3.84 0 1.45-.338 2.73-1.014 3.84h3.88v6.05c2.324-1.22 3.894-3.61 3.894-6.393C20.512 3.61 18.942 1.22 16.618.001zM11.66.001H4.99C2.235.001 0 2.235 0 4.99v14.02C0 21.765 2.235 24 4.99 24h6.67c4.953 0 8.986-4.033 8.986-8.987V8.988C20.647 4.033 16.612.001 11.66.001zm-1.013 16.617h-2.2v-3.323h2.2c1.232 0 2.228-1 2.228-2.228s-.996-2.228-2.228-2.228h-2.2V5.515h5.547v3.323h-2.228c-1.232 0-2.228.995-2.228 2.228s.996 2.228 2.228 2.228h2.228v3.323H10.647z" fill="currentColor"/></svg> },
    { id: 'apay', name: 'Apple Pay', icon: <svg className="h-8 w-8" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Apple Pay</title><path d="M10.155 24c.773 0 1.54-.25 2.21-.743.68-.493 1.137-1.183 1.366-2.072l.255-1.047.254 1.047c.23.89.687 1.58 1.367 2.072.67.492 1.437.742 2.21.742.636 0 1.257-.19 1.764-.567.507-.378.895-.89.117-1.538-.78-.647-1.17-1.55-1.17-2.708 0-1.157.39-2.062 1.17-2.708.778-.647.16-1.16-.115-1.538-.508-.377-1.129-.567-1.765-.567-.88 0-1.684.29-2.416.87l-.254-1.01c.203-.133.43-.242.68-.328.25-.086.505-.13.765-.13.372 0 .73.067 1.07.202.342.135.63.332.866.592l.06.06c.216.24.38.504.49.792.11.288.165.588.165.899 0 .528-.15 1.01-.45 1.44-.3.432-.733.74-1.3.924.568.184.996.488 1.287.912.29.424.437.912.437 1.464 0 .612-.172 1.17-.516 1.67-.344.504-.805.864-1.383 1.08-.58.216-1.192.324-1.838.324-.648 0-1.272-.108-1.874-.324-.602-.216-1.087-.576-1.456-1.08-.37-.5-.555-1.058-.555-1.67 0-.552.147-1.04.44-1.464.292-.424.724-.728 1.294-.912-.568-.184-1-.492-1.3-.924-.3-.43-.45-.912-.45-1.44 0-.312.055-.612.165-.899.11-.288.274-.552.49-.792l.06-.06c.236-.26.524-.457.865-.592.342-.135.7-.202 1.07-.202.26 0 .515.044.765.13.25.086.477.195.68.327l-.254 1.008c-.732-.58-1.537-.87-2.416-.87-.636 0-1.257.19-1.764.567-.275.378-.895.89-.115 1.538.78.646 1.17 1.55 1.17 2.708 0 1.158-.39 2.063-1.17 2.709-.78.646-.16 1.16.115 1.538.508.377 1.128.567 1.764.567m-7.85-11.856c1.163 0 2.253.33 3.268.99V6.36c0-.432-.06-.828-.18-1.188-.12-.36-.312-.696-.576-.996-.264-.3-.588-.54-.972-.72-.384-.18-1.2-.27-2.448-.27-1.584 0-2.832.36-3.744 1.08-.912.72-1.368 1.8-1.368 3.24 0 .96.18 1.8.54 2.52.36.72.828 1.272 1.404 1.656.576.384 1.2.576 1.872.576.288 0 .564-.024.828-.072.264-.048.504-.12.72-.216m-2.1-7.068c.552 0 1.008.156 1.368.468.36.312.54.72.54 1.224 0 .456-.156.84-.468 1.152-.312.312-.72.468-1.224.468-.528 0-.972-.156-1.332-.468-.36-.312-.54-.708-.54-1.188 0-.48.18-.876.54-1.188.36-.312.804-.468 1.332-.468z" fill="currentColor"/></svg> },
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0, transition: { staggerChildren: 0.1, duration: 0.4 } },
  exit: { opacity: 0, x: -100, transition: { duration: 0.4 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [step, setStep] = useState<'selection' | 'payment' | 'confirmation'>('selection');
  const [selectedPack, setSelectedPack] = useState<DiamondPack | null>(null);
  const [playerId, setPlayerId] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);
  
  const handleNextToPayment = () => {
    if (selectedPack && playerId) {
      setStep('payment');
    }
  };

  const handleConfirmPurchase = () => {
    if (selectedPayment) {
      setStep('confirmation');
    }
  };

  const handleReset = () => {
    setStep('selection');
    setSelectedPack(null);
    setPlayerId('');
    setSelectedPayment(null);
  };

  const renderContent = () => {
    switch (step) {
      case 'selection':
        return (
          <motion.div
            key="selection"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Choose Your Diamond Pack</h2>
              <p className="text-muted-foreground mt-2">Select a diamond pack and enter your Player ID to continue.</p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {diamondPacks.map((pack) => (
                <Card
                  key={pack.id}
                  onClick={() => setSelectedPack(pack)}
                  className={cn(
                    'cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-accent/20',
                    selectedPack?.id === pack.id ? 'border-accent ring-2 ring-accent' : 'border-border'
                  )}
                >
                  <CardContent className="p-4 text-center space-y-2 flex flex-col items-center justify-center h-full">
                    <Gem className="mx-auto h-8 w-8 text-accent" />
                    <p className="font-bold text-lg">{pack.diamonds}</p>
                    <p className="text-sm text-muted-foreground">+ {pack.bonus} Bonus</p>
                    <p className="font-headline font-semibold text-primary">${pack.price.toFixed(2)}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4 max-w-sm mx-auto">
              <Label htmlFor="playerId" className="text-lg flex items-center justify-center gap-2 font-headline">
                <User className="h-5 w-5" /> Your Player ID
              </Label>
              <Input
                id="playerId"
                type="text"
                placeholder="Enter your Player ID"
                value={playerId}
                onChange={(e) => setPlayerId(e.target.value)}
                className="text-center text-lg h-12"
              />
            </motion.div>

            <motion.div variants={itemVariants} className="text-center">
              <Button
                size="lg"
                onClick={handleNextToPayment}
                disabled={!selectedPack || !playerId}
                className="w-full max-w-sm font-headline text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Continue
              </Button>
            </motion.div>
          </motion.div>
        );

      case 'payment':
        return (
          <motion.div
            key="payment"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="relative text-center">
              <Button variant="ghost" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2" onClick={() => setStep('selection')}>
                  <ArrowLeft />
              </Button>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Payment Method</h2>
              <p className="text-muted-foreground mt-2">Select your preferred payment method.</p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="max-w-md mx-auto bg-card/50">
                  <CardHeader>
                      <CardTitle className="font-headline">Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                      <p><strong>Player ID:</strong> {playerId}</p>
                      <p><strong>Package:</strong> {selectedPack?.diamonds} + {selectedPack?.bonus} Diamonds</p>
                      <p className="text-2xl font-bold text-primary"><strong>Total:</strong> ${selectedPack?.price.toFixed(2)}</p>
                  </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {paymentMethods.map((method) => (
                <Card
                  key={method.id}
                  onClick={() => setSelectedPayment(method)}
                  className={cn(
                    'cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-accent/20',
                    selectedPayment?.id === method.id ? 'border-accent ring-2 ring-accent' : 'border-border'
                  )}
                >
                  <CardContent className="p-4 text-center flex flex-col items-center justify-center gap-2 h-full">
                    {method.icon}
                    <p className="font-semibold text-sm">{method.name}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
            
            <motion.div variants={itemVariants} className="text-center">
              <Button
                size="lg"
                onClick={handleConfirmPurchase}
                disabled={!selectedPayment}
                className="w-full max-w-sm font-headline text-lg bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Confirm Purchase
              </Button>
            </motion.div>
          </motion.div>
        );

      case 'confirmation':
        return (
          <motion.div
            key="confirmation"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="text-center space-y-8 flex flex-col items-center"
          >
            <motion.div variants={itemVariants}>
              <CheckCircle2 className="h-24 w-24 text-green-500 mx-auto" />
              <h2 className="font-headline text-4xl font-bold text-primary mt-4">Purchase Successful!</h2>
              <p className="text-muted-foreground mt-2">Your diamonds are on their way to your account.</p>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <Card className="w-full max-w-md bg-card/50 text-left">
                  <CardHeader>
                      <CardTitle className="font-headline">Receipt</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                      <p><strong>Player ID:</strong> <span className="font-mono">{playerId}</span></p>
                      <p><strong>Package:</strong> {selectedPack?.diamonds} Diamonds + {selectedPack?.bonus} Bonus</p>
                      <p><strong>Amount Paid:</strong> <span className="font-bold text-primary">${selectedPack?.price.toFixed(2)}</span></p>
                      <p><strong>Payment Method:</strong> {selectedPayment?.name}</p>
                  </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Button
                size="lg"
                onClick={handleReset}
                className="font-headline text-lg"
              >
                Make Another Purchase
              </Button>
            </motion.div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 rounded-full filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/20 rounded-full filter blur-3xl opacity-30"></div>
      
        <div className="w-full max-w-4xl mx-auto z-10 space-y-8">
            <header className="text-center">
                <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">
                <span className="text-primary">Diamond</span> <span className="text-foreground">Dash</span>
                </h1>
                <p className="text-muted-foreground mt-2">Your one-stop shop for Free Fire diamonds</p>
            </header>
            
            <AnimatePresence mode="wait">
                {renderContent()}
            </AnimatePresence>
        </div>
    </main>
  );
}
