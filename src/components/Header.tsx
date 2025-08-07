
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, Gem } from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
                <Gem className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">Diamond Dash</span>
            </Link>
          </div>
          <div className="flex items-center">
            <Button variant="ghost">
              <User className="mr-2 h-5 w-5" />
              Account
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

    