
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    name: 'Sarah L.',
    role: 'Patient',
    quote: "Book Your Medical made finding a specialist so easy. The appointment reminders are a lifesaver! I can't imagine going back to the old way of booking.",
    avatarId: 'testimonial-1',
  },
  {
    name: 'John D.',
    role: 'Patient',
    quote: 'The platform is incredibly user-friendly. I booked an appointment for my son in minutes. Highly recommended for busy parents.',
    avatarId: 'testimonial-2',
  },
  {
    name: 'Emily R.',
    role: 'Patient',
    quote: "I was skeptical at first, but the experience was seamless from start to finish. The quality of care I received was top-notch.",
    avatarId: 'testimonial-3',
  },
];

export function Testimonials() {
  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by Patients Like You
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">
            Hear what our users are saying about their Book Your Medical experience.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const avatar = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
              return (
                <CarouselItem key={index}>
                  <div className="p-2">
                    <Card className="h-full">
                      <CardContent className="p-8 flex flex-col items-center text-center justify-center">
                         {avatar ? (
                            <Image
                            src={avatar.imageUrl}
                            alt={`Avatar of ${testimonial.name}`}
                            width={80}
                            height={80}
                            className="rounded-full mb-4"
                            data-ai-hint={avatar.imageHint}
                            />
                        ) : null}
                        <blockquote className="text-lg font-medium">
                          “{testimonial.quote}”
                        </blockquote>
                        <div className="mt-4">
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex"/>
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
