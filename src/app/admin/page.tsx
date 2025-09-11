
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Loader2, LogOut, Save, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import type { User } from '@supabase/supabase-js';

type Product = {
  id: number;
  name: string;
  seller: string;
  image: string;
  price: number;
  originalPrice?: number | null;
  upi_link: string;
  active: boolean;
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
    const { data, error } = await supabase.from('products').select('*').order('id');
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

  const handleProductChange = (id: number, field: keyof Product, value: any) => {
    setProducts(products.map(p => {
        if (p.id === id) {
            if (field === 'price') {
                const newPrice = parseFloat(value);
                return { ...p, price: isNaN(newPrice) ? 0 : newPrice };
            }
            return { ...p, [field]: value };
        }
        return p;
    }));
  };

  const handleSaveProduct = async (product: Product) => {
    setSavingProductId(product.id);
    const { error } = await supabase
      .from('products')
      .update({
        name: product.name,
        price: product.price,
        image: product.image,
        upi_link: product.upi_link,
        active: product.active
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
        description: `${product.name} has been updated.`,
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
            <CardTitle>Manage Products</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>
            ) : (
              <div className="space-y-6">
                {products.map(product => (
                  <Card key={product.id} className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-1 flex flex-col items-center justify-center">
                             {product.image ? (
                                <Image src={product.image} alt={product.name} width={128} height={128} className="rounded-md object-cover border" />
                             ) : (
                                <div className="w-32 h-32 bg-muted rounded-md flex items-center justify-center">
                                    <ImageIcon className="h-16 w-16 text-muted-foreground" />
                                </div>
                             )}
                        </div>
                        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor={`name-${product.id}`}>Product Name</Label>
                                <Input id={`name-${product.id}`} value={product.name} onChange={(e) => handleProductChange(product.id, 'name', e.target.value)} />
                            </div>
                             <div>
                                <Label htmlFor={`price-${product.id}`}>Price (₹)</Label>
                                <Input id={`price-${product.id}`} type="number" value={product.price} onChange={(e) => handleProductChange(product.id, 'price', e.target.value)} />
                            </div>
                            <div className="sm:col-span-2">
                                <Label htmlFor={`image-${product.id}`}>Image URL</Label>
                                <Input id={`image-${product.id}`} value={product.image} onChange={(e) => handleProductChange(product.id, 'image', e.target.value)} />
                            </div>
                            <div className="sm:col-span-2">
                                <Label htmlFor={`upi_link-${product.id}`}>Payment URL</Label>
                                <Input id={`upi_link-${product.id}`} value={product.upi_link} onChange={(e) => handleProductChange(product.id, 'upi_link', e.target.value)} />
                            </div>
                             <div className="flex items-center space-x-2">
                                <Switch id={`active-${product.id}`} checked={product.active} onCheckedChange={(checked) => handleProductChange(product.id, 'active', checked)} />
                                <Label htmlFor={`active-${product.id}`}>Active</Label>
                            </div>
                             <div className="flex justify-end items-end">
                                <Button onClick={() => handleSaveProduct(product)} disabled={savingProductId === product.id}>
                                    {savingProductId === product.id ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                                    Save
                                </Button>
                            </div>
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
