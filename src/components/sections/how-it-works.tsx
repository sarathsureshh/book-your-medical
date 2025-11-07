
const steps = [
  {
    step: 1,
    title: 'Find a Doctor',
    description: 'Search for specialists by name, location, or medical field. Read reviews from other patients.',
  },
  {
    step: 2,
    title: 'Select a Timeslot',
    description: 'View the doctor\'s availability and choose a time that works best for you.',
  },
  {
    step: 3,
    title: 'Book Your Appointment',
    description: 'Confirm your details and book your appointment instantly. It\'s that simple!',
  },
];

export function HowItWorks() {
  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Booking in 3 Easy Steps
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">
            Our process is designed to be as simple and straightforward as possible.
          </p>
        </div>
        <div className="relative mt-12">
            <div className="absolute left-1/2 top-4 hidden h-full w-px -translate-x-1/2 bg-border md:block"></div>
            <div className="grid gap-12 md:grid-cols-3">
            {steps.map((step, index) => (
                <div key={index} className="relative flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl z-10">
                    {step.step}
                </div>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
                </div>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
}
