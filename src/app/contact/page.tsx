
import type { Metadata } from 'next';
import { ContactForm } from '@/components/sections/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the Book Your Medical team. We are here to help with any questions or support you need.',
};

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'support@bookyourmedical.com', href: 'mailto:support@bookyourmedical.com' },
  { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  { icon: MapPin, label: 'Address', value: '123 Health St, Wellness City, 12345', href: '#' },
];

export default function ContactPage() {
  return (
    <div className="bg-background">
      <header className="py-16 md:py-24 bg-secondary text-center">
        <div className="container px-4 md:px-6">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Contact Us</h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
            We're here to help. Reach out to us with your questions, feedback, or support requests.
          </p>
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <h2 className="font-headline text-3xl font-bold">Get in Touch</h2>
              <p className="text-muted-foreground">
                Whether you have a question about our services, need assistance with your booking, or want to provide feedback, our team is ready to answer all your questions.
              </p>
              <div className="space-y-6">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-md">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{label}</h3>
                      <a href={href} className="text-muted-foreground hover:text-primary transition-colors">
                        {value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-center">
                <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
