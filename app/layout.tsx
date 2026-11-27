import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Alvin Anto | Developer & Problem Solver',
  description: 'Alvin Anto’s portfolio. Explore Research Hub, AgriAssist, and AI Product Manager Copilot: thoughtful software built around real problems.',
  openGraph: { title: 'Alvin Anto | Developer & Problem Solver', description: 'A little curiosity. A lot of building. Explore my projects, experience, and approach to software.', type: 'website' },
  robots: { index: true, follow: true },
  icons: { icon: '/icon.svg' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
