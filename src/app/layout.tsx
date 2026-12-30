import type { Metadata } from "next";
import { Inter, Calistoga } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import {twMerge} from "tailwind-merge"

const inter = Inter({subsets:['latin'], variable: '--font-sans'})
const calistoga = Calistoga({subsets:['latin'], variable: '--font-serif', weight : ['400'],})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mohamed Fouad | Full-Stack Software Engineer",
  description: "Full-Stack Software Engineer in Riyadh building production-ready web applications, from database design to deployment. Founder of Daftaar, an Arabic-first SaaS platform serving 30+ paying merchants.",
  alternates: { canonical: "/" },
  authors: [{ name: "Mohamed Fouad", url: "https://github.com/MooFouad" }],
  creator: "Mohamed Fouad",
  publisher: "Mohamed Fouad",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Mohamed Fouad - Full-Stack Software Engineer",
    title: "Mohamed Fouad | Full-Stack Software Engineer",
    description: "Full-Stack Software Engineer in Riyadh building production-ready web applications, from database design to deployment. Founder of Daftaar, an Arabic-first SaaS platform serving 30+ paying merchants.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mohamed Fouad - Full-Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Fouad | Full-Stack Software Engineer",
    description: "Full-Stack Software Engineer in Riyadh building production-ready web applications, from database design to deployment. Founder of Daftaar, an Arabic-first SaaS platform serving 30+ paying merchants.",
    creator: "@Mo_fouad0",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mohamed Fouad",
    jobTitle: "Full-Stack Software Engineer",
    worksFor: {
      "@type": "Organization",
      name: "GTS"
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Riyadh",
      addressCountry: "Saudi Arabia"
    },
    email: "mofouad001@gmail.com",
    telephone: "+966505232544",
    url: SITE_URL,
    sameAs: [
      "https://www.linkedin.com/in/mohamed-fouad001",
      "https://github.com/MooFouad",
      "https://x.com/Mo_fouad0"
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Menoufia University"
    },
    knowsAbout: [
      "TypeScript",
      "Node.js",
      "Next.js",
      "React",
      "NestJS",
      "PostgreSQL",
      "REST APIs",
      "Docker"
    ]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={twMerge(inter.variable, calistoga.variable,"bg-gray-900 text-white antialiased font-sans")}>{children}</body>
    </html>
  );
}
