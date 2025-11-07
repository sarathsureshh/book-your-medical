
import type { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Find answers to common questions about Book Your Medical\'s services, booking process, and account management.',
};

const faqs = [
  {
    question: 'How do I book an appointment?',
    answer: 'You can book an appointment in three simple steps: 1) Search for a doctor or service, 2) Choose an available time slot, and 3) Confirm your booking details. You will receive an instant confirmation via email and SMS.',
  },
  {
    question: 'Is there a fee for using Book Your Medical?',
    answer: 'No, Book Your Medical is a completely free service for patients. You only pay for the medical services you receive from the healthcare provider, as you normally would.',
  },
  {
    question: 'Can I reschedule or cancel my appointment?',
    answer: 'Yes, you can easily reschedule or cancel your appointments through your Book Your Medical account dashboard. Please be mindful of the clinic\'s cancellation policy, which is displayed during the booking process.',
  },
  {
    question: 'Are the doctors on Book Your Medical verified?',
    answer: 'Absolutely. We have a rigorous verification process for all healthcare providers on our platform. We verify their medical licenses, credentials, and experience to ensure you receive care from trusted professionals.',
  },
  {
    question: 'How does Book Your Medical handle my personal data?',
    answer: 'We take your privacy very seriously. All your personal and health information is encrypted and stored securely, compliant with industry-standard data protection regulations. For more details, please read our Privacy Policy.',
  },
    {
    question: 'Can I book appointments for my family members?',
    answer: 'Yes, our platform supports family accounts, allowing you to manage appointments for your children, spouse, or other dependents all in one place.',
  },
];

export default function FAQPage() {
  return (
    <div className="bg-background">
      <header className="py-16 md:py-24 bg-secondary text-center">
        <div className="container px-4 md:px-6">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Frequently Asked Questions</h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
      </header>
      
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl mx-auto px-4 md:px-6">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-semibold text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
