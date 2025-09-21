
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, LogOut, Save, Trash2, ClipboardPaste, Power, PowerOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { User } from '@supabase/supabase-js';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';

type Product = {
  id: number;
  name: string;
  price: number;
  upi_link: string;
  seller?: string;
  active?: boolean;
};

type ProductTimers = {
  [productId: number]: number; // Store expiry timestamp
};

export default function AdminPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingProductId, setSavingProductId] = useState<number | null>(null);
  const [productTimers, setProductTimers] = useState<ProductTimers>({});
  const [timersLoaded, setTimersLoaded] = useState(false);
  const [, setTick] = useState(0); // To force re-render for timer update

  const [analyticsCode, setAnalyticsCode] = useState('');
  const [isAnalyticsEnabled, setIsAnalyticsEnabled] = useState(false);
  const [isAnalyticsSaving, setIsAnalyticsSaving] = useState(false);


  useEffect(() => {
    const checkUser = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) throw error;

        if (!session) {
          router.push('/admin/login');
        } else {
          setUser(session.user);
          fetchProductsAndAnalytics();
        }
      } catch (error) {
        console.error("Auth error:", error);
        router.push('/admin/login');
      }
    };
    checkUser();
  }, [router]);

  useEffect(() => {
    // Load timers from localStorage only on the client side
    if (typeof window !== 'undefined') {
        const savedTimers = localStorage.getItem('productTimers');
        if (savedTimers) {
            setProductTimers(JSON.parse(savedTimers));
        }
        setTimersLoaded(true);
    }
  }, []);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTick(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timerInterval);
  }, []);
  
  useEffect(() => {
    // Save timers to localStorage whenever they change
    if (typeof window !== 'undefined' && timersLoaded) {
      localStorage.setItem('productTimers', JSON.stringify(productTimers));
    }
  }, [productTimers, timersLoaded]);

  const fetchProductsAndAnalytics = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('products').select().order('id');
    if (error) {
      toast({
        title: 'Error fetching products',
        description: error.message,
        variant: 'destructive',
      });
    } else if (data) {
      setProducts(data);
       if (data.length > 0) {
        setAnalyticsCode(data[0].seller || '');
        setIsAnalyticsEnabled(data[0].active || false);
      }
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  const handleUpiLinkChange = (id: number, value: string) => {
    setProducts(products.map(p => p.id === id ? { ...p, upi_link: value } : p));
    // Clear timer when user starts editing
    setProductTimers(prev => {
        const newTimers = { ...prev };
        delete newTimers[id];
        return newTimers;
    });
  };
  
  const handleClearUrl = (id: number) => {
      handleUpiLinkChange(id, '');
  };

  const handlePasteUrl = async (id: number) => {
    try {
        if (!navigator.clipboard) {
            toast({
                title: 'Paste Failed',
                description: 'Clipboard API not available. This may be due to browser settings or an insecure connection (not HTTPS).',
                variant: 'destructive',
            });
            return;
        }
        const text = await navigator.clipboard.readText();
        handleUpiLinkChange(id, text);
        toast({
          title: 'Pasted!',
          description: 'URL pasted from clipboard.',
        });
    } catch (err) {
        console.error('Paste error:', err);
        toast({
          title: 'Paste Failed',
          description: 'Could not read from clipboard. Please check browser permissions.',
          variant: 'destructive',
        });
    }
  };

  const handleSaveProduct = async (product: Product) => {
    setSavingProductId(product.id);
    const { error } = await supabase
      .from('products')
      .update({
        upi_link: product.upi_link,
      })
      .eq('id', product.id);

    if (error) {
      toast({
        title: `Error updating ${product.name}`,
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Success',
        description: `${product.name} payment URL has been updated.`,
      });
      // Set timer for this product
      setProductTimers(prev => ({
          ...prev,
          [product.id]: Date.now() + 30 * 60 * 1000
      }));
    }
    setSavingProductId(null);
  };
  
  const handleSaveAnalytics = async () => {
    setIsAnalyticsSaving(true);
    const analyticsProduct = products.find(p => p.id === 1);
    if (!analyticsProduct) {
        toast({ title: "Error", description: "Could not find product with ID 1 to save settings.", variant: "destructive"});
        setIsAnalyticsSaving(false);
        return;
    }

    const { error } = await supabase
      .from('products')
      .update({ 
          seller: analyticsCode,
          active: isAnalyticsEnabled,
      })
      .eq('id', 1);

    if (error) {
      toast({
        title: 'Error Saving Analytics',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Success',
        description: 'Google Analytics settings have been updated.',
      });
    }
    setIsAnalyticsSaving(false);
  };

  const formatTime = (ms: number) => {
      if (ms <= 0) return '00:00';
      const totalSeconds = Math.floor(ms / 1000);
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-black">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-black text-foreground font-body">
      <header className="bg-background border-b shadow-sm">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold font-headline">Admin Dashboard</h1>
          <Button onClick={handleLogout} variant="outline" size="sm">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>
      <main className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {loading ? (
          <div className="flex justify-center mt-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
        ) : (
          <div className="space-y-4">
            {products.map(product => {
              if (product.id === 1 && products.length > 1) return null;

              const expiryTime = productTimers[product.id];
              const remainingTime = expiryTime ? expiryTime - Date.now() : 0;
              const isExpired = expiryTime && remainingTime <= 0;

              return (
                <Card key={product.id}>
                  <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                          <h3 className="font-semibold font-headline text-sm flex-1 pr-4">{product.name}</h3>
                          <p className="text-xs text-muted-foreground font-medium whitespace-nowrap">Price: <span className="font-bold text-foreground">₹{product.price}</span></p>
                      </div>
                       {timersLoaded && expiryTime && !isExpired && (
                           <div className="text-xs text-center mb-2">
                                <span className="font-mono font-semibold text-foreground">
                                    Expires in: {formatTime(remainingTime)}
                                </span>
                           </div>
                       )}
                       {timersLoaded && isExpired && (
                           <div className="text-xs font-bold text-red-500 text-center mb-2">
                               Link expired
                           </div>
                       )}
                      <div className="space-y-2">
                          <Label htmlFor={`upi_link-${product.id}`} className="text-xs">Payment URL</Label>
                          <div className="flex items-center gap-2">
                              <Input 
                                  id={`upi_link-${product.id}`} 
                                  value={product.upi_link} 
                                  onChange={(e) => handleUpiLinkChange(product.id, e.target.value)}
                                  placeholder="Enter payment URL"
                                  className="h-9"
                              />
                          </div>
                      </div>
                      <div className="flex justify-start items-center mt-3 gap-2">
                          <Button size="sm" onClick={() => handleSaveProduct(product)} disabled={savingProductId === product.id} className="h-9 px-3">
                              {savingProductId === product.id ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                              Save
                          </Button>
                          <Button size="icon" variant="outline" className="h-9 w-9 flex-shrink-0" onClick={() => handleClearUrl(product.id)}>
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Clear</span>
                          </Button>
                          <Button size="icon" variant="outline" className="h-9 w-9 flex-shrink-0" onClick={() => handlePasteUrl(product.id)}>
                              <ClipboardPaste className="h-4 w-4" />
                              <span className="sr-only">Paste</span>
                          </Button>
                      </div>
                  </CardContent>
                </Card>
              )
            })}
             <Card>
                <CardContent className="p-4">
                    <h3 className="font-semibold font-headline text-sm mb-3">Google Analytics</h3>
                    <div className="space-y-2">
                        <Label htmlFor="analytics-code" className="text-xs">Analytics Head Code</Label>
                        <Textarea
                            id="analytics-code"
                            placeholder="Paste your full Google Analytics <script> code here..."
                            value={analyticsCode}
                            onChange={(e) => setAnalyticsCode(e.target.value)}
                            className="font-mono text-xs h-32"
                        />
                    </div>
                     <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                           <Switch 
                                id="analytics-enabled"
                                checked={isAnalyticsEnabled}
                                onCheckedChange={setIsAnalyticsEnabled}
                            />
                            <Label htmlFor="analytics-enabled" className="text-sm">
                                {isAnalyticsEnabled ? "Enabled" : "Disabled"}
                            </Label>
                             {isAnalyticsEnabled ? <Power className="h-4 w-4 text-green-500" /> : <PowerOff className="h-4 w-4 text-red-500" />}
                        </div>
                        <Button size="sm" onClick={handleSaveAnalytics} disabled={isAnalyticsSaving} className="h-9 px-3">
                            {isAnalyticsSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                            Save Analytics Settings
                        </Button>
                    </div>
                </CardContent>
             </Card>
          </div>
        )}
      </main>
    </div>
  );
}
