import type { Metadata } from "next";
import { Cairo, Space_Grotesk, Anton } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  title: "يوسف عاطف | مطور واجهات أمامية ومصمم تجربة مستخدم",
  description:
    "بورتفوليو يوسف عاطف معروف — مطور واجهات أمامية (React / Next.js) ومصمم UI/UX. ببني مواقع سريعة، متاجر إلكترونية، وصفحات هبوط بتحقق نتائج حقيقية للبراندات.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "يوسف عاطف | مطور واجهات أمامية ومصمم تجربة مستخدم",
    description:
      "ببني مواقع ومنصات ويب سريعة ومتجاوبة بتحول الزوار لعملاء حقيقيين.",
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${grotesk.variable} ${anton.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
