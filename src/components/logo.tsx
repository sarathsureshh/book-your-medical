
import { Stethoscope } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className, inSheet }: { className?: string, inSheet?: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-xl font-bold text-primary',
        'font-headline',
        className
      )}
    >
      <Stethoscope className={cn('h-6 w-6', inSheet ? "h-7 w-7" : "h-6 w-6")} />
      <span className={cn('whitespace-nowrap', inSheet ? "text-2xl" : "text-xl")}>Book Your Medical</span>
    </Link>
  );
}
