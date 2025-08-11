
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ChevronLeft, User, Mail, Phone, Home as HomeIcon, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type UserProfile = {
    name: string;
    email: string;
    phone: string;
    address: string;
};

export default function ProfilePage() {
    const router = useRouter();
    const { toast } = useToast();
    const [profile, setProfile] = useState<UserProfile>({
        name: '',
        email: '',
        phone: '',
        address: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        const loginId = localStorage.getItem('loginId');
        
        if (!loginId) {
            router.push('/login');
            return;
        }

        const storedProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
        
        let initialEmail = '';
        let initialPhone = '';

        if(loginId.includes('@')) {
            initialEmail = loginId;
        } else if (/^\d+$/.test(loginId)) {
            initialPhone = loginId;
        }

        setProfile({
            name: storedProfile.name || '',
            email: storedProfile.email || initialEmail,
            phone: storedProfile.phone || initialPhone,
            address: storedProfile.address || ''
        });

    }, [router]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setProfile(prev => ({ ...prev, [id]: value }));
    };

    const handleSave = () => {
        setIsLoading(true);
        setTimeout(() => {
            localStorage.setItem('userProfile', JSON.stringify(profile));
            toast({
                title: "Success",
                description: "Your profile has been updated.",
            });
            router.push('/account');
            setIsLoading(false);
        }, 1000);
    };
    
    const isLoginIdField = (field: 'email' | 'phone') => {
        if (!isClient) return true; // Disable on server and initial client render
        const loginId = localStorage.getItem('loginId') || '';
        if (field === 'email') return loginId.includes('@');
        if (field === 'phone') return /^\d+$/.test(loginId);
        return false;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-background text-foreground font-body">
            <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10 h-14">
                <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
                    <ChevronLeft className="h-5 w-5" />
                </Button>
                <h1 className="text-lg font-bold text-center flex-1 font-headline">Edit Profile</h1>
                <div className="w-8"></div>
            </header>

            <main className="p-4 sm:p-6 max-w-2xl mx-auto space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base font-headline">Personal Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                             <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="name" placeholder="Enter your full name" value={profile.name} onChange={handleInputChange} className="pl-10"/>
                            </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="email" type="email" placeholder="Enter your email" value={profile.email} onChange={handleInputChange} disabled={isLoginIdField('email')} className="pl-10 disabled:cursor-not-allowed disabled:opacity-70" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="phone" type="tel" placeholder="Enter your phone number" value={profile.phone} onChange={handleInputChange} disabled={isLoginIdField('phone')} className="pl-10 disabled:cursor-not-allowed disabled:opacity-70" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="address">Address (Optional)</Label>
                            <div className="relative">
                                <HomeIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Textarea id="address" placeholder="Enter your address" value={profile.address} onChange={handleInputChange} className="pl-10" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Button onClick={handleSave} className="w-full font-bold" disabled={isLoading || !isClient}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Changes
                </Button>
            </main>
        </div>
    );
}
