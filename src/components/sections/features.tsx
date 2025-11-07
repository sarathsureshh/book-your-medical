
import { CalendarCheck, Stethoscope, Clock, Users } from 'lucide-react';

const features = [
  {
    icon: Stethoscope,
    title: 'Verified Specialists',
    description: 'Access a network of highly qualified and experienced medical professionals.',
  },
  {
    icon: CalendarCheck,
    title: 'Easy Online Booking',
    description: 'Schedule your appointments in just a few clicks, anytime, anywhere.',
  },
  {
    icon: Clock,
    title: 'Appointment Reminders',
    description: 'Never miss an appointment with our automated SMS and email reminders.',
  },
  {
    icon: Users,
    title: 'Family Accounts',
    description: 'Manage appointments for your entire family under a single, convenient account.',
  },
];

export function Features() {
  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Why Choose Book Your Medical?
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">
            We provide a seamless and trustworthy platform to manage all your healthcare needs.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-md transition-transform hover:-translate-y-2">
              <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
