import type { Metadata } from "next";
import { ClerkProvider } from '@clerk/nextjs'
import { Analytics } from '@vercel/analytics/next';
import "./globals.css";

export const metadata: Metadata = {
  title: "Slotly — Online booking pages for independent barbers",
  description:
    "Stop taking bookings through Instagram DMs. Give your barber business its own online booking page so customers pick their haircut and book themselves 24/7.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider signInUrl="/sign-in" signUpUrl="/sign-up">
      <html
        lang="en"
        className="h-full antialiased"
      >
        <body className="min-h-full flex flex-col">
          {children}
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  );
}
