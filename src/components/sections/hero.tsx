import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <section className="relative h-[calc(100vh-4rem)] min-h-[500px] w-full">
      {heroImage ? (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative z-10 flex h-full items-center justify-center text-center">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Your Health, Simplified.
            </h1>
            <p className="text-lg text-gray-200 md:text-xl">
              Find and book appointments with top doctors, specialists, and clinics in your area. Fast, easy, and convenient.
            </p>
            <div>
              <Button asChild size="lg">
                <Link href="/services">Book an Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
