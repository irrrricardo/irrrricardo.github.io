import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: {
    default: 'Renxiang Chu | AI for Biological Design and Discovery',
    template: '%s | Renxiang Chu',
  },
  description: 'Renxiang Chu (储任翔) studies Basic Medical Sciences and Economics at Peking University. His research includes retinal aging, scientific agents, and clinical world models.',
  keywords: [
    'Renxiang Chu',
    'AI for medicine',
    'AI for Science',
    'protein design',
    'RNA design',
    'molecular design',
    'computational biology',
    'medical imaging',
    'AI co-scientist',
    'scientific memory',
    'reinforcement learning',
    'retinal aging',
    'SciEngram',
    'HistoSeek',
    'clinical world models',
    'Peking University',
  ],
  authors: [{ name: 'Renxiang Chu', url: 'https://irrrricardo.github.io/' }],
  openGraph: {
    title: 'Renxiang Chu | AI for Biological Design and Discovery',
    description: 'Research on retinal aging, scientific agents, and clinical world models at Peking University and Northeastern University.',
    url: 'https://irrrricardo.github.io/',
    siteName: 'Renxiang Chu',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-14">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
