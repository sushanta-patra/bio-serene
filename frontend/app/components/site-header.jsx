"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigationRoutes = [
  { href: "/#services", label: "Services" },
  { href: "/#products", label: "Products" },
  { href: "/#about", label: "About" },
  { href: "/#contact-details", label: "Contact" },
];

export default function SiteHeader() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const difference = currentY - previousY;

      if (currentY < 80 || difference < -4) {
        setIsHidden(false);
      } else if (difference > 4) {
        setIsHidden(true);
      }

      previousY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogoClick = (event) => {
    if (window.location.pathname !== "/") return;

    event.preventDefault();
    window.history.replaceState(null, "", "/#hero");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsHidden(false);
  };

  return (
    <header className={`site-header${isHidden ? " site-header--hidden" : ""}`}>
      <Link
        className="brand"
        href="/#hero"
        aria-label="BioSerene home"
        onClick={handleLogoClick}
      >
        BIO SERENE
      </Link>
      <nav aria-label="Primary navigation">
        {navigationRoutes.map(({ href, label }) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
