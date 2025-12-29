"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const path = window.location.pathname;
    setActiveLink(path);
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const scrollDifference = Math.abs(currentScrollY - lastScrollY);

          // Sayfa en üstteyse her zaman göster
          if (currentScrollY < 50) {
            setIsVisible(true);
          } else {
            // Minimum scroll farkı kontrolü (daha smooth için)
            if (scrollDifference > 5) {
              // Aşağı kaydırıyorsa gizle, yukarı kaydırıyorsa göster
              if (currentScrollY > lastScrollY && currentScrollY > 150) {
                setIsVisible(false);
              } else if (currentScrollY < lastScrollY) {
                setIsVisible(true);
              }
            }
          }

          setLastScrollY(currentScrollY);
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav className={`navbar ${isVisible ? "visible" : "hidden"}`}>
      <div className="container">
        <div className="nav-wrapper">
          {/* Logo */}
          <Link href="/" className="logo">
            <Image
              src="/icons/Logo.png"
              alt="TownClub Logo"
              width={50}
              height={50}
              className="logo-img"
            />
            <span className="logo-text">TownClub</span>
          </Link>

          {/* Desktop Menu */}
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li>
              <Link
                href="/"
                className={activeLink === "/" ? "active" : ""}
              >
                Ana Sayfa
              </Link>
            </li>
            <li>
              <Link
                href="/hizmetlerimiz"
                className={activeLink === "/hizmetlerimiz" ? "active" : ""}
              >
                Hizmetlerimiz
              </Link>
            </li>
            <li>
              <Link
                href="/paketler"
                className={activeLink === "/paketler" ? "active" : ""}
              >
                Paketler
              </Link>
            </li>
            <li>
              <Link
                href="/kadromuz"
                className={activeLink === "/kadromuz" ? "active" : ""}
              >
                Kadromuz
              </Link>
            </li>
            <li>
              <Link
                href="/hakkimizda"
                className={activeLink === "/hakkimizda" ? "active" : ""}
              >
                Hakkımızda
              </Link>
            </li>
            <li>
              <Link
                href="/galeri"
                className={activeLink === "/galeri" ? "active" : ""}
              >
                Galeri
              </Link>
            </li>
            <li>
              <Link
                href="/iletisim"
                className={activeLink === "/iletisim" ? "active" : ""}
              >
                İletişim
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <div 
            className="hamburger"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  );
}

