import type { Metadata } from 'next';
import './globals.css';
import './school.css';

export const metadata: Metadata = {
  title: 'Prince Edward School | Harare',
  description: 'Character, scholarship and brotherhood. Discover life at Prince Edward School in Harare, Zimbabwe.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
