import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://jodhpurcallgirl.online";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Call Girls Jodhpur | Call 9887502418",
    template: "%s | Call Girl Jodhpur",
  },

  description:
    "Jodhpur Call Girls | Escorts in Jodhpur | Jodhpur Escort Girls Service ",

  applicationName: "Call Girl Jodhpur",
  category: "travel",

  keywords: [
    "Call girl Jodhpur",
    "call girl in Jodhpur",
    "jodhpur call girl",
    "escorts service jodhpur",
    "escort service",
    "callgirljodhpur",
    "Jodhpur call girl"
  ],

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Call girl Jodhpur | Call 9887502418",
    title: "Call Girls Jodhpur | Trusted | Secure",
    description:
      "Call Girls Jodhpur | Trusted | Secure",
  },

  twitter: {
    card: "summary",
    title: "Call Girls Jodhpur | Call 9887502418",
    description:
      "Jodhpur Call Girls | Escorts in Jodhpur | Jodhpur Escort Girls Service It is hard to imagine that when visiting the historic Blue City of Jodhpur",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10100f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
