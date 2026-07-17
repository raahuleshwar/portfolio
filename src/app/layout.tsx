import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "A. Raahuleshwar | AI & Data Science Engineer",
  description:
    "AI & Data Science Engineer specializing in Machine Learning, OCR, Explainable AI, Data Analytics, and Full Stack AI Applications.",
  keywords: [
    "A. Raahuleshwar",
    "Raahuleshwar",
    "AI Engineer",
    "Data Science Engineer",
    "Machine Learning",
    "Deep Learning",
    "OCR",
    "Explainable AI",
    "Python Developer",
  ],
  authors: [{ name: "A. Raahuleshwar" }],
  creator: "A. Raahuleshwar",
  metadataBase: new URL("https://github.com/raahuleshwar"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/raahuleshwar",
    title: "A. Raahuleshwar | AI & Data Science Engineer",
    description:
      "AI & Data Science Engineer specializing in Machine Learning, OCR, Explainable AI, Data Analytics, and Full Stack AI Applications.",
    siteName: "A. Raahuleshwar Portfolio",
    images: [
      {
        url: "/assets/avatar.jpg",
        width: 800,
        height: 800,
        alt: "A. Raahuleshwar Profile Portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A. Raahuleshwar | AI & Data Science Engineer",
    description:
      "AI & Data Science Engineer specializing in Machine Learning, OCR, Explainable AI, Data Analytics, and Full Stack AI Applications.",
    images: ["/assets/avatar.jpg"],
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
    "name": "A. Raahuleshwar",
    "jobTitle": "Artificial Intelligence & Data Science Engineer",
    "url": "https://github.com/raahuleshwar",
    "image": "https://github.com/raahuleshwar/avatar.jpg", // placeholder canonical link
    "sameAs": [
      "https://github.com/raahuleshwar",
      "https://www.linkedin.com/in/raahuleshwar-a-21325520b",
      "https://raahuleshwar.wixstudio.com/mysite",
    ],
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "SRM Valliammai Engineering College",
    },
    "knowsAbout": [
      "Artificial Intelligence",
      "Data Science",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "OCR",
      "Explainable AI",
      "FastAPI",
      "React",
      "Next.js",
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${cormorantGaramond.variable} antialiased`}
      >
        {/* Skip to Main Content Link for Keyboard Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-md focus:outline-none"
        >
          Skip to main content
        </a>
        
        {children}

        {/* JSON-LD Structured Schema Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
