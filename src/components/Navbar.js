"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Categories", path: "/categories" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logoArea} onClick={closeMenu}>
          <Image
            src="/images/logo.png"
            alt="Shree Radheshyam Farm & Nursery Logo"
            width={180}
            height={60}
            priority
            style={{ objectFit: "contain" }}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className={`${styles.nav} ${isOpen ? styles.open : ""}`}>
          {navItems.map((item) => {
            const isActive =
              pathname === item.path ||
              (item.path !== "/" && pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`${styles.navLink} ${isActive ? styles.activeLink : ""}`}
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            );
          })}
          {/* Brochure CTA */}
          <a
            href="/Short-Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtn}
            onClick={closeMenu}
          >
            📄 Download Brochure
          </a>
        </nav>

        {/* Burger menu for Mobile */}
        <button
          className={`${styles.burger} ${isOpen ? styles.open : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className={styles.burgerLine}></span>
          <span className={styles.burgerLine}></span>
          <span className={styles.burgerLine}></span>
        </button>
      </div>
    </header>
  );
}
