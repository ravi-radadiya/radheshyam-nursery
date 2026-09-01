import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand Info */}
          <div className={styles.colBrand}>
            <div className={styles.brandLogo}>
              <Image
                src="/images/logo.png"
                alt="Shree Radheshyam Farm & Nursery Logo"
                width={180}
                height={60}
                style={{ objectFit: "contain" }}
              />
            </div>
            <p className={styles.description}>
              Established in 1972, we specialize in producing and supplying a premium range of trees, seasonal plants, indoor plants, shrubs, and fruit trees for outdoor plantations, landscape architectural projects, and indoor environments.
            </p>
            <div className={styles.socials}>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/radheshyam_farm_and_nursery"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Instagram Profile"
              >
                📸
              </a>
              {/* Facebook (Placeholder) */}
              <a
                href="#"
                className={styles.socialLink}
                aria-label="Facebook Profile"
              >
                👤
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linksList}>
              <li>
                <Link href="/" className={styles.link}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className={styles.link}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/categories" className={styles.link}>
                  Plant Categories
                </Link>
              </li>
              <li>
                <Link href="/blog" className={styles.link}>
                  Care Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.link}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Plant Categories Shortlist */}
          <div>
            <h4 className={styles.colTitle}>Our Plants</h4>
            <ul className={styles.linksList}>
              <li>
                <Link href="/categories?filter=indoor" className={styles.link}>
                  Indoor Air Purifiers
                </Link>
              </li>
              <li>
                <Link href="/categories?filter=outdoor" className={styles.link}>
                  Outdoor Blooms
                </Link>
              </li>
              <li>
                <Link href="/categories?filter=succulents" className={styles.link}>
                  Earthy Succulents
                </Link>
              </li>
              <li>
                <Link href="/categories?filter=rare" className={styles.link}>
                  Rare Collector Plants
                </Link>
              </li>
            </ul>
          </div>

          {/* Address & Contact Info */}
          <div>
            <h4 className={styles.colTitle}>Nursery Visit</h4>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>📍</span>
                <span>
                  <strong>Address:</strong>
                  <br />
                  Nr. Chokdi, Uttarsanda - 387 370,
                  <br />
                  Ta. Nadiad, Dist. Kheda,
                  <br />
                  Gujarat, India.
                </span>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <span>
                  <strong>Phone:</strong>
                  <br />
                  +91 972 594 5767
                </span>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>✉️</span>
                <span>
                  <strong>Email:</strong>
                  <br />
                  shreeradheshyamnursery@gmail.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p>© {currentYear} Shree Radheshyam Farm & Nursery. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link href="/about" className={styles.bottomLink}>
              Legacy
            </Link>
            <Link href="/contact" className={styles.bottomLink}>
              Find Us
            </Link>
            <a href="/Short-Brochure.pdf" target="_blank" rel="noopener noreferrer" className={styles.bottomLink}>
              Brochure
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
