import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/app/providers';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'react-hot-toast';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TaskFlow — Task Management',
  description: 'Production-style task management with JWT auth and role-based access control.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AuthProvider>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 4000,
                className: 'bg-white dark:bg-[#111111] text-zinc-900 dark:text-zinc-100 border border-black/10 dark:border-white/[0.08] shadow-lg',
                style: {
                  fontSize: '13px',
                  fontFamily: 'var(--font-inter)',
                },
                success: { iconTheme: { primary: '#34d399', secondary: 'transparent' } },
                error: { iconTheme: { primary: '#f87171', secondary: 'transparent' } },
              }}
            />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
