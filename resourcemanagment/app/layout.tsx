import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resource Management System',
  description: 'Manage organizational resources efficiently',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Resource Management System</title>
      </head>
      <body>{children}</body>
    </html>
  );
}
