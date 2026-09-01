import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function About() {
  return (
    <>
      {/* About Header Banner */}
      <section className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>Our Legacy & Journey</h1>
          <p className={styles.subtitle}>
            Shree Radheshyam Farm & Nursery: Cultivating quality plant collections and landscapes since 1972.
          </p>
        </div>
      </section>

      {/* Main Story Grid */}
      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {/* Story Content */}
            <div className={styles.storyContent}>
              <h2 className={styles.sectionHeading}>Who We Are</h2>
              <div className={styles.divider}></div>
              <p className={styles.text}>
                We are <strong>Shree Radheshyam Farm & Nursery</strong>, a premier sole proprietorship based in the Kheda district of Gujarat. Established in 1972, we have built over 50 years of rich horticultural expertise. Our lifelong mission is to supply superior botanical assets that serve as the lifeline of our environment.
              </p>
              <div className={styles.highlightText}>
                "Trees and plants serve as the lifeline of our Earth; they are the foundation of our survival."
              </div>
              <p className={styles.text}>
                We specialize in cultivating a premium range of outdoor shade trees, seasonal flowering plants, indoor air purifiers, evergreen shrubs, fruit trees, and exotic collector species. Our experts verify root stability and soil composition at every growth unit to streamline consistent quality.
              </p>
              <p className={styles.text}>
                Thanks to our ethical business policies, wide distribution network, and competitive pricing structure, we have set a benchmark in the Indian agricultural and landscaping industry.
              </p>
            </div>

            {/* Story Image */}
            <div className={styles.imgWrapper}>
              <Image
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop"
                alt="Shree Radheshyam Greenhouse Facility"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats Counter Section */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <span className={styles.statNum}>50+</span>
              <span className={styles.statLabel}>Years of Experience</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Organic Cultivation</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNum}>500+</span>
              <span className={styles.statLabel}>Species of Plants</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNum}>15k+</span>
              <span className={styles.statLabel}>Happy Plant Parents</span>
            </div>
          </div>
        </div>
      </section>

      {/* Collaborations and Government Infrastructure Projects */}
      <section className={`${styles.projectsSection} section`}>
        <div className="container">
          <div className={styles.projectsContent}>
            <h2 className={styles.sectionHeading} style={{ textAlign: "center" }}>
              Our Projects & Collaborations
            </h2>
            <p className={styles.subtitle} style={{ textAlign: "center", marginTop: "10px" }}>
              Our plant quality has enabled us to work with world-renowned landscape designers and execute state-level public forestry setups.
            </p>
          </div>

          <div className={styles.collabGrid}>
            {/* Collab 1: Architects */}
            <div className={styles.collabCard}>
              <h3 className={styles.collabTitle}>
                <span>🏛️</span> Landscape Architects Collaborations
              </h3>
              <p className={styles.text} style={{ fontSize: "0.95rem" }}>
                We proudly supply tailored plant inventories for projects managed by highly acclaimed landscape designers globally:
              </p>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  <span className={styles.listIcon}>✔</span>
                  <span><strong>Prabhakar B Bhagwat (PBB):</strong> Landmark Indian landscape projects.</span>
                </li>
                <li className={styles.listItem}>
                  <span className={styles.listIcon}>✔</span>
                  <span><strong>Bill Bensley:</strong> Premium resort and botanical design suites across Bangkok and Bali.</span>
                </li>
                <li className={styles.listItem}>
                  <span className={styles.listIcon}>✔</span>
                  <span><strong>Tom Stuart-Smith (TSS):</strong> Specialized English garden estates based in St Albans, England.</span>
                </li>
                <li className={styles.listItem}>
                  <span className={styles.listIcon}>✔</span>
                  <span><strong>Modern Design Collaborations:</strong> Mr. Shivansh Singh (Studio 2+2), Mr. Omkar Shete (Topio Design Studio), and Anjali Jain (Share Ground).</span>
                </li>
              </ul>
            </div>

            {/* Collab 2: Govt Projects */}
            <div className={styles.collabCard}>
              <h3 className={styles.collabTitle}>
                <span>🌳</span> Gujarat Government Projects
              </h3>
              <p className={styles.text} style={{ fontSize: "0.95rem" }}>
                We have supplied premium-grade plant stocks for notable ecological sites developed by the Gujarat State Government:
              </p>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  <span className={styles.listIcon}>✔</span>
                  <span>
                    <strong>Nature Park (Science City, Ahmedabad):</strong>
                    <br />
                    Lush green environment trees and ornamental shrub displays.
                  </span>
                </li>
                <li className={styles.listItem}>
                  <span className={styles.listIcon}>✔</span>
                  <span>
                    <strong>Jadeshwar Van (Odhav, Ahmedabad):</strong>
                    <br />
                    Afforestation and urban forestry plant layouts.
                  </span>
                </li>
                <li className={styles.listItem}>
                  <span className={styles.listIcon}>✔</span>
                  <span>
                    <strong>Arogya Van (Kevadiya):</strong>
                    <br />
                    Supply of medicinal and therapeutic herbs near the Statue of Unity.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: "60px" }}>
            <Link href="/contact" className={styles.text} style={{ color: "var(--accent)", fontWeight: "600" }}>
              Want to partner with us for a landscaping project? Contact our team →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
