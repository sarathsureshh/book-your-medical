"use client";
import { useState, useEffect } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Review the Terms of Service for using the MediBooker platform. Your use of our services is subject to these terms.',
};

export default function TermsPage() {
    const [lastUpdated, setLastUpdated] = useState('');

    useEffect(() => {
        setLastUpdated(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
    }, []);

  return (
    <div className="bg-background">
      <header className="py-16 md:py-24 bg-secondary">
        <div className="container px-4 md:px-6 text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Terms of Service</h1>
          {lastUpdated && <p className="mt-4 text-muted-foreground">Last updated: {lastUpdated}</p>}
        </div>
      </header>
      
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl mx-auto px-4 md:px-6">
          <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">
            <h2 className="font-headline text-2xl font-bold text-foreground">1. Agreement to Terms</h2>
            <p>
              By using our website, MediBooker, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. We may update these terms from time to time, and your continued use of the service constitutes acceptance of those changes.
            </p>

            <h2 className="font-headline text-2xl font-bold text-foreground mt-8">2. Description of Service</h2>
            <p>
              MediBooker provides a platform for users to find and book appointments with healthcare providers. We are not a healthcare provider ourselves. Any medical advice or services are provided by third-party professionals, and we are not responsible for their services or advice.
            </p>
            
            <h2 className="font-headline text-2xl font-bold text-foreground mt-8">3. User Responsibilities</h2>
            <p>
              You agree to provide accurate and complete information when creating an account and booking appointments. You are responsible for maintaining the confidentiality of your account and password and for all activities that occur under your account.
            </p>
            
            <h2 className="font-headline text-2xl font-bold text-foreground mt-8">4. Limitation of Liability</h2>
            <p>
              MediBooker shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the services.
            </p>

            <h2 className="font-headline text-2xl font-bold text-foreground mt-8">5. Governing Law</h2>
            <p>
              These Terms shall be governed by the laws of the jurisdiction in which our company is established, without respect to its conflict of law provisions.
            </p>

            <h2 className="font-headline text-2xl font-bold text-foreground mt-8">6. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at: <a href="mailto:legal@medibooker.com" className="text-primary hover:underline">legal@medibooker.com</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
