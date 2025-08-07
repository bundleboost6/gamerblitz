
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  return (
    <footer className="bg-card text-card-foreground border-t border-border font-body">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-lg font-bold font-headline">Diamond Dash</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Your one-stop shop for game top-ups. Fast, secure, and reliable service.
            </p>
          </div>
          <div>
            <h4 className="font-semibold font-headline">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-primary">Home</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Games</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Promotions</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold font-headline">Legal</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Refund Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold font-headline">Newsletter</h4>
            <p className="text-sm text-muted-foreground mt-4">Subscribe for updates and exclusive offers.</p>
            <div className="flex mt-2 gap-2">
              <Input placeholder="Enter your email" className="flex-1" />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Diamond Dash. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
