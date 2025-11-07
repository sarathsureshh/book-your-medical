
import Image from 'next/image';
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Book Your Medical\'s mission to simplify healthcare access and meet the team dedicated to your well-being.',
};

const teamMembers = [
  { name: 'Dr. Guru Kishore', role: 'Founder & CEO', imageId: 'team-1' },
  { name: 'Aravind Kumar', role: 'Chief Technology Officer', imageId: 'team-2' },
  { name: 'Prathibha Patel', role: 'Head of Patient Experience', imageId: 'team-3' },
];

const values = [
    'Patient-Centricity',
    'Accessibility',
    'Trust & Transparency',
    'Innovation',
    'Quality Care Network'
];

export default function AboutPage() {
    const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-image');
  return (
    <div className="bg-background">
      <header className="py-16 md:py-24 bg-secondary text-center">
        <div className="container px-4 md:px-6">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">About Book Your Medical</h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
            We are dedicated to revolutionizing the way you connect with healthcare providers.
          </p>
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl font-bold">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              At Book Your Medical, our mission is to bridge the gap between patients and healthcare providers through innovative technology. We believe that everyone deserves easy, timely, and transparent access to quality medical care. By simplifying the appointment booking process, we empower individuals to take control of their health and well-being with confidence and ease.
            </p>
            <p className="text-muted-foreground leading-relaxed">
                We strive to create a healthier future where managing medical appointments is no longer a source of stress, but a seamless part of life.
            </p>
          </div>
          <div>
            {aboutImage && (
                <Image 
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg object-cover"
                    data-ai-hint={aboutImage.imageHint}
                />
            )}
          </div>
        </div>
      </section>

       <section className="py-16 md:py-24 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4">
            <h2 className="font-headline text-3xl font-bold">Our Core Values</h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">
              The principles that guide every decision we make.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
              {values.map(value => (
                  <div key={value} className="flex flex-col items-center text-center">
                      <CheckCircle className="h-8 w-8 text-primary mb-2" />
                      <p className="font-semibold">{value}</p>
                  </div>
              ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4">
            <h2 className="font-headline text-3xl font-bold">Meet Our Team</h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">
              The passionate individuals behind Book Your Medical.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => {
              const memberImage = PlaceHolderImages.find(p => p.id === member.imageId);
              return (
              <Card key={member.name} className="text-center">
                <CardContent className="p-6">
                  {memberImage && (
                    <Image
                      src={memberImage.imageUrl}
                      alt={`Portrait of ${member.name}`}
                      width={120}
                      height={120}
                      className="rounded-full mx-auto mb-4"
                      data-ai-hint={memberImage.imageHint}
                    />
                  )}
                  <h3 className="text-lg font-bold">{member.name}</h3>
                  <p className="text-primary">{member.role}</p>
                </CardContent>
              </Card>
            )})}
          </div>
        </div>
      </section>
    </div>
  );
}
