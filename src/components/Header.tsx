
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, Gem } from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black backdrop-blur-sm border-b border-gray-800 font-body">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-white hover:text-primary transition-colors">
                <Gem className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold font-headline">Diamond Dash</span>
            </Link>
          </div>
          <div className="flex items-center">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800 hover:text-primary">
                <User className="mr-1.5 h-4 w-4" />
                Account
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
