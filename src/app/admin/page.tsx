
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, LogOut, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { User } from '@supabase/supabase-js';

type Product = {
  id: number;
  name: string;
  price: number;
  upi_link: string;
};

export default function AdminPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingProductId, setSavingProductId] = useState<number | null>(null);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/admin/login');
      } else {
        setUser(session.user);
        fetchProducts();
      }
    };
    checkUser();
  }, [router]);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('products').select('id, name, price, upi_link').order('id');
    if (error) {
      toast({
        title: 'Error fetching products',
        description: error.message,
        variant: 'destructive',
      });
    } else if (data) {
      setProducts(data);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  const handleUpiLinkChange = (id: number, value: string) => {
    setProducts(products.map(p => p.id === id ? { ...p, upi_link: value } : p));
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
    }
    setSavingProductId(null);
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold font-headline">Admin Dashboard</h1>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Manage Product Payment URLs</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>
            ) : (
              <div className="space-y-6">
                {products.map(product => (
                  <Card key={product.id} className="p-4">
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                            <h3 className="text-lg font-semibold font-headline">{product.name}</h3>
                            <p className="text-sm text-muted-foreground font-medium">Price: <span className="font-bold text-foreground">₹{product.price}</span></p>
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor={`upi_link-${product.id}`}>Payment URL</Label>
                            <Input 
                                id={`upi_link-${product.id}`} 
                                value={product.upi_link} 
                                onChange={(e) => handleUpiLinkChange(product.id, e.target.value)}
                                placeholder="Enter the full payment URL"
                            />
                        </div>
                        <div className="flex justify-end items-end">
                            <Button onClick={() => handleSaveProduct(product)} disabled={savingProductId === product.id}>
                                {savingProductId === product.id ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                                Save URL
                            </Button>
                        </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
