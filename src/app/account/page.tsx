
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, User, Mail, Phone, Home as HomeIcon, Edit } from 'lucide-react';

type UserProfile = {
    name: string;
    email: string;
    phone: string;
    address: string;
};

export default function AccountPage() {
    const router = useRouter();
    const [profile, setProfile] = useState<UserProfile>({
        name: 'N/A',
        email: 'N/A',
        phone: 'N/A',
        address: 'N/A'
    });
    const [loginId, setLoginId] = useState<string | null>(null);

    useEffect(() => {
        const storedLoginId = localStorage.getItem('loginId');
        setLoginId(storedLoginId);

        if (!storedLoginId) {
            router.push('/login');
            return;
        }

        const storedProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
        
        let initialEmail = '';
        let initialPhone = '';

        if(storedLoginId.includes('@')) {
            initialEmail = storedLoginId;
        } else if (/^\d+$/.test(storedLoginId)) {
            initialPhone = storedLoginId;
        }

        setProfile({
            name: storedProfile.name || 'Not Set',
            email: storedProfile.email || initialEmail || 'Not Set',
            phone: storedProfile.phone || initialPhone || 'Not Set',
            address: storedProfile.address || 'Not Set'
        });

    }, [router]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-background text-foreground font-body">
            <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10 h-14">
                <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
                    <ChevronLeft className="h-5 w-5" />
                </Button>
                <h1 className="text-lg font-bold text-center flex-1 font-headline">My Account</h1>
                <Button variant="ghost" size="icon" onClick={() => router.push('/profile')} className="h-8 w-8">
                    <Edit className="h-5 w-5" />
                </Button>
            </header>

            <main className="p-4 sm:p-6 max-w-2xl mx-auto space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base font-headline">Your Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                            <User className="h-5 w-5 text-muted-foreground" />
                            <div className="flex-1">
                                <p className="text-xs text-muted-foreground">Name</p>
                                <p className="font-semibold">{profile.name}</p>
                            </div>
                        </div>
                         <div className="flex items-center gap-4">
                            <Mail className="h-5 w-5 text-muted-foreground" />
                             <div className="flex-1">
                                <p className="text-xs text-muted-foreground">Email</p>
                                <p className="font-semibold">{profile.email}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Phone className="h-5 w-5 text-muted-foreground" />
                           <div className="flex-1">
                                <p className="text-xs text-muted-foreground">Phone</p>
                                <p className="font-semibold">{profile.phone}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <HomeIcon className="h-5 w-5 text-muted-foreground mt-1" />
                             <div className="flex-1">
                                <p className="text-xs text-muted-foreground">Address</p>
                                <p className="font-semibold whitespace-pre-wrap">{profile.address}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
