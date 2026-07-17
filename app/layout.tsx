import type { Metadata } from "next";
import { Inter, Space_Grotesk, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://shield-drive-insurance-task.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "ShieldDrive Insurance — Free Auto Insurance Quote in 60 Seconds",
  description:
    "Compare auto insurance coverage built for your exact vehicle. Licensed in all 50 states. Get your free, no-obligation quote in under a minute.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "ShieldDrive Insurance — Free Auto Insurance Quote in 60 Seconds",
    description:
      "Compare auto insurance coverage built for your exact vehicle. Licensed in all 50 states. Get your free quote in under a minute.",
    url: siteUrl,
    siteName: "ShieldDrive Insurance",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShieldDrive Insurance — Free Auto Insurance Quote in 60 Seconds",
    description:
      "Compare auto insurance coverage built for your exact vehicle. Licensed in all 50 states.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}>{children}
        <Toaster richColors position="top-right" />
      </body>
      
    </html>
  );
}
