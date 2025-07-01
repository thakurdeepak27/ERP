import type { Metadata } from 'next';
import { ReduxProvider } from '@/providers/ReduxProvider';
import { ThemeProviders } from '@/components/providers/ThemeProviders';

export const metadata: Metadata = {
  title: 'ERP System',
  description: 'Enterprise Resource Planning System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <ThemeProviders>
            {children}
          </ThemeProviders>
        </ReduxProvider>
      </body>
    </html>
  );
} 