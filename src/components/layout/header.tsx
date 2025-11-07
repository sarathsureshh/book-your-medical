"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { navLinks, type NavLink } from '@/lib/nav-links';
import { usePathname } from 'next/navigation';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLinkItem = ({ href, label, isMobile = false }: NavLink & { isMobile?: boolean }) => {
    const isActive = pathname === href;
    const linkClasses = cn(
      "transition-colors hover:text-primary",
      isActive ? "text-primary font-semibold" : "text-foreground/80",
      isMobile ? "text-lg" : "text-sm font-medium"
    );

    if (isMobile) {
      return (
        <SheetClose asChild>
          <Link href={href} className={linkClasses}>{label}</Link>
        </SheetClose>
      );
    }
    
    return <Link href={href} className={linkClasses}>{label}</Link>;
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-transparent bg-background transition-all duration-300',
        isScrolled ? 'border-border/40 bg-background/95 backdrop-blur-sm shadow-sm' : ''
      )}
    >
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Logo />

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLinkItem key={link.href} {...link} />
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Button asChild className="hidden md:flex" variant="secondary">
            <Link href="/contact">Book Now</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px]">
              <div className="p-4">
                <div className="mb-8 flex justify-between items-center">
                   <Logo inSheet={true} />
                   <SheetClose asChild>
                    <Button variant="ghost" size="icon">
                      <X className="h-6 w-6" />
                      <span className="sr-only">Close menu</span>
                    </Button>
                   </SheetClose>
                </div>
                <nav className="flex flex-col items-start gap-6">
                  {navLinks.map((link) => (
                    <NavLinkItem key={link.href} {...link} isMobile={true}/>
                  ))}
                   <Button asChild size="lg" className="w-full mt-4">
                    <Link href="/contact">Book Now</Link>
                  </Button>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
