import type { Metadata } from 'next';
import { Inter, Inter_Tight, Newsreader, JetBrains_Mono, Anonymous_Pro, Fira_Code } from 'next/font/google';
import './globals.css';

// The portfolio / DeskCharm type: Inter for text, Inter Tight for headlines, one Newsreader italic word in gold.
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const interTight = Inter_Tight({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display' });
const newsreader = Newsreader({ subsets: ['latin'], weight: ['400', '500'], style: ['italic'], variable: '--font-serif' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });
const anonymousPro = Anonymous_Pro({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-anonymous' });
const firaCode = Fira_Code({ subsets: ['latin'], variable: '--font-fira' });

export const metadata: Metadata = {
  title: 'DSA Forge — interview prep, one day at a time',
  description: 'A day-by-day interview plan with an AI coach and interviewer: DSA, system design, behavioural, your own work and stack, and graded mocks.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${newsreader.variable} ${jetbrainsMono.variable} ${anonymousPro.variable} ${firaCode.variable}`}
    >
      <body suppressHydrationWarning className="font-sans">
        {children}
      </body>
    </html>
  );
}
