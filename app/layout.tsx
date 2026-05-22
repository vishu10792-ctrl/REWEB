import type {Metadata} from 'next';
import { Playfair_Display, Montserrat } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: 'Skyline Crest Realty',
  description: 'Finding Spaces That Feel Like Home. Premium real estate consultancy.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body suppressHydrationWarning className="font-sans text-stone-900 bg-stone-50 relative">
        <Navbar />
        <main className="min-h-screen flex flex-col pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
