import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Montserrat } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Caleb Joshua Uchechukwu | Designer & Videographer",
  description:
    "Personal portfolio of Caleb Joshua Uchechukwu. Graphics Designer, Brand Identity Designer, and Videographer based in Port Harcourt, Nigeria. 4 years turning briefs into sharp visual systems and high-retention video edits for Nigerian and international brands.",
  keywords: [
    "Caleb Joshua Uchechukwu",
    "Graphics Designer Port Harcourt",
    "Brand Identity Designer Nigeria",
    "Videographer Nigeria",
    "CapCut Video Editor",
    "CorelDRAW Designer",
    "Photoshop Designer",
    "The CJ Brand",
  ],
  authors: [{ name: "Caleb Joshua Uchechukwu" }],
  openGraph: {
    title: "Caleb Joshua Uchechukwu | Designer & Videographer",
    description:
      "Graphics design, brand identity systems, and crisp video edits. Built in Port Harcourt for brands everywhere.",
    type: "website",
    locale: "en_NG",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('cj-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${montserrat.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
