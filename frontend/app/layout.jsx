import Link from "next/link";
import { Outfit } from "next/font/google";
import SiteHeader from "./components/site-header";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-brand",
});

// oxlint-disable-next-line react/only-export-components -- Next.js reads metadata from layouts.
export const metadata = {
  title: "BioSerene | Cosmetic and Wellness Manufacturing",
  description:
    "Private label and contract manufacturing for skincare, haircare, and nutraceutical brands.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={outfit.variable}>
        <div className="site-shell">
          <SiteHeader />
          {children}
          <footer className="site-footer">
            <div className="footer-grid">
              <div className="footer-about">
                <Link className="footer-brand" href="/">
                  BioSerene
                </Link>
                <p>
                  Private label and contract manufacturing for skincare,
                  haircare, and wellness brands.
                </p>
              </div>
              <div className="footer-column">
                <h2>Explore</h2>
                <Link href="/#services">Manufacturing services</Link>
                <Link href="/#products">Product categories</Link>
                <Link href="/#about">About BioSerene</Link>
                <Link href="/#quote">Request a quote</Link>
              </div>
              <div className="footer-column">
                <h2>Contact</h2>
                <a href="mailto:support@biosereneinc.com">
                  support@biosereneinc.com
                </a>
                <a href="tel:+17729077900">+1 (772) 907-7900</a>
                <p>
                  4398 SW Port Way
                  <br />
                  Palm City, FL 34990, USA
                </p>
              </div>
            </div>
            <div className="footer-bottom">
              <span>BioSerene</span>
              <span>Skincare / Haircare / Nutraceuticals</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
