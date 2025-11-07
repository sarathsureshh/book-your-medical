
import Image from 'next/image';
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore a wide range of medical services available for booking through Book Your Medical, from general consultations to specialized treatments.',
};

const services = [
  { title: 'Dental Checkup', description: 'Comprehensive dental exams, cleanings, and treatments.', imageId: 'service-1' },
  { title: 'Eye Examinations', description: 'Full vision tests and checks for eye health.', imageId: 'service-2' },
  { title: 'Cardiac Health', description: 'ECG, stress tests, and consultations with cardiologists.', imageId: 'service-3' },
  { title: 'Physiotherapy', description: 'Rehabilitation and physical therapy sessions.', imageId: 'service-4' },
  { title: 'General Consultation', description: 'Primary care appointments with general practitioners.', imageId: 'service-5' },
  { title: 'Pediatric Care', description: 'Specialized healthcare services for children and infants.', imageId: 'service-6' },
];

const bookingSteps = [
    { step: '01', title: 'Search & Select', description: 'Use our search filters to find the right specialist or service. Compare profiles, read reviews, and make an informed choice.' },
    { step: '02', title: 'Choose a Date', description: 'View real-time availability of doctors and select a convenient appointment slot that fits your schedule.' },
    { step: '03', title: 'Confirm & Go', description: 'Receive instant confirmation and reminders for your appointment. All you need to do is show up!' },
];

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <header className="py-16 md:py-24 bg-secondary text-center">
        <div className="container px-4 md:px-6">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Medical Services</h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
            A comprehensive range of healthcare services at your fingertips.
          </p>
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
                const serviceImage = PlaceHolderImages.find(p => p.id === service.imageId);
                return (
                <Card key={service.title} className="overflow-hidden transition-shadow hover:shadow-lg">
                    {serviceImage && (
                        <div className="aspect-video relative">
                            <Image
                                src={serviceImage.imageUrl}
                                alt={service.title}
                                fill
                                className="object-cover"
                                data-ai-hint={serviceImage.imageHint}
                            />
                        </div>
                    )}
                    <CardHeader>
                        <CardTitle>{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{service.description}</p>
                    </CardContent>
                </Card>
            )})}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4">
            <h2 className="font-headline text-3xl font-bold">The Booking Flow</h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">
                Our streamlined process ensures you can book your appointments with ease and confidence.
            </p>
          </div>
          <div className="mt-12 space-y-12">
            {bookingSteps.map((step, index) => (
                <div key={step.step} className="grid md:grid-cols-5 gap-8 items-center">
                    <div className={`md:col-span-1 text-center md:text-left ${index % 2 !== 0 ? 'md:order-last md:text-right' : ''}`}>
                        <span className="text-6xl font-bold text-primary/20">{step.step}</span>
                    </div>
                    <div className={`md:col-span-4 space-y-2 ${index % 2 !== 0 ? 'md:text-right' : ''}`}>
                        <h3 className="font-headline text-2xl font-bold">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                    </div>
                </div>
            ))}
          </div>
           <div className="text-center mt-16">
            <Button asChild size="lg">
                <Link href="/contact">Start Your Booking</Link>
            </Button>
           </div>
        </div>
      </section>
    </div>
  );
}
