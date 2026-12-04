import type { Metadata } from "next";
import Link from "next/link";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://neurologistdirectories.com"),
  title: {
    default: "NeurologistDirectories.com | Neurologist Directory",
    template: "%s | NeurologistDirectories.com",
  },
  description:
    "NeurologistDirectories.com is a professional, easy-to-use neurologist directory helping patients and families find local neurologists and neurology practices across the United States and Canada.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "NeurologistDirectories.com | Neurologist Directory",
    description:
      "Trusted resource to explore and compare neurologists and neurology practices across North America.",
    url: "/",
    siteName: "NeurologistDirectories.com",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "NeurologistDirectories.com logo preview",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <head>
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-3GYZ5F249F"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-3GYZ5F249F');
            `,
          }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8586688641645596"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex min-h-screen flex-col bg-surface text-foreground">
          <header className="w-full border-b-[3px] border-teal bg-teal text-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  href="/"
                  className="text-[11px] font-bold tracking-[0.28em] sm:text-xs text-white hover:text-white hover:underline transition-colors"
                  aria-label="NeurologistDirectories.com – go to homepage"
                >
                  NeurologistDirectories.com
                </Link>
                <nav className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="Main navigation">
                  <Link
                    href="/"
                    className="text-xs font-medium text-white/90 hover:text-white hover:underline transition-colors"
                  >
                    USA
                  </Link>
                  <Link
                    href="/canada"
                    className="text-xs font-medium text-white/90 hover:text-white hover:underline transition-colors"
                  >
                    Canada
                  </Link>
                  <Link
                    href="/contact"
                    className="text-xs font-medium text-white/90 hover:text-white hover:underline transition-colors"
                  >
                    Contact
                  </Link>
                  <Link
                    href="/claim"
                    className="inline-flex items-center rounded-full border-2 border-current px-4 py-1.5 font-semibold transition hover:opacity-80 text-xs text-white/90 hover:text-white hover:underline"
                  >
                    Add or Edit Your Listing
                  </Link>
                  <Link
                    href="/advertise"
                    className="inline-flex items-center rounded-full bg-teal px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-teal-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    Advertise
                  </Link>
                </nav>
              </div>
              <p className="ml-4 hidden max-w-xs text-right text-xs text-white/90 sm:block">
                Trusted neurologist directory for patients and families.
              </p>
            </div>
          </header>

          <main className="flex-1">{children}</main>


          <footer className="w-full border-t border-teal/10 bg-surface">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 text-xs text-foreground/80 sm:px-6 lg:px-8">
              <p>
                © {new Date().getFullYear()} NeurologistDirectories.com. For
                informational purposes only – always verify licensing,
                certifications, and safety requirements with your local authority.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/about" className="hover:text-teal-soft">
                  About this directory
                </Link>
                <Link href="/contact" className="hover:text-teal-soft">
                  Contact
                </Link>
                <Link href="/directory" className="hover:text-teal-soft">
                  Full Directory
                </Link>
                <Link href="/privacy" className="hover:text-teal-soft">
                  Privacy &amp; terms
                </Link>
                <Link href="/advertise" className="hover:text-teal-soft">
                  Advertise
                </Link>
                <Link href="/claim" className="hover:text-teal-soft">
                  Add or Edit Your Listing
                </Link>
                <Link href="/advertise" className="hover:text-teal-soft">
                  For neurology practices
                </Link>
                <Link href="/advertise" className="hover:text-teal-soft">
                  Featured Listing
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
