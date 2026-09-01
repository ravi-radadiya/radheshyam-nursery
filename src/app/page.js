import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import PlantCard from "@/components/PlantCard";
import plantsData from "@/data/plants.json";

export default function Home() {
  // Get 3 plants for the featured section
  const featuredPlants = plantsData.slice(0, 3);

  const categories = [
    {
      name: "Indoor Air Purifiers",
      slug: "indoor",
      count: "3 Plants",
      image: "https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=600&auto=format&fit=crop",
    },
    {
      name: "Outdoor Blooms",
      slug: "outdoor",
      count: "1 Plant",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=600&auto=format&fit=crop",
    },
    {
      name: "Earthy Succulents",
      slug: "succulents",
      count: "1 Plant",
      image: "https://images.unsplash.com/photo-1520302630591-fd1c66ed11db?q=80&w=600&auto=format&fit=crop",
    },
    {
      name: "Rare Collector",
      slug: "rare",
      count: "1 Plant",
      image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=600&auto=format&fit=crop",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <span className={styles.heroTagline}>Welcome to Radheshyam Nursery</span>
            <h1 className={styles.heroTitle}>Bring Life & Freshness to Your Spaces</h1>
            <p className={styles.heroDesc}>
              Since 1972, we have been producing and supplying a premium range of healthy plants, trees, and ornamental collections. Trusted by renowned landscape architects and plant lovers alike.
            </p>
            <div className={styles.heroCta}>
              <Link href="/categories" className={styles.ctaBtn}>
                🌿 Browse Our Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Showcase Section */}
      <section className="section">
        <div className="container">
          <h2 className={styles.sectionTitle}>Curated Collections</h2>
          <p className={styles.sectionSubtitle}>
            Explore our curated categories of healthy plants grown locally in organic soil mixes and nurtured with expert care.
          </p>

          <div className={styles.catGrid}>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories?filter=${cat.slug}`}
                className={styles.catCard}
                style={{
                  backgroundImage: `linear-gradient(transparent 30%, rgba(20, 53, 37, 0.85) 100%), url(${cat.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className={styles.catCardContent}>
                  <h3 className={styles.catCardName}>{cat.name}</h3>
                  <span className={styles.catCardCount}>{cat.count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Plants Section */}
      <section className={`${styles.featured} section`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Featured Best Sellers</h2>
          <p className={styles.sectionSubtitle}>
            A handpicked selection of our most loved and popular green companions. Perfect for homes, offices, and outdoor landscaping.
          </p>

          <div className={styles.plantsGrid}>
            {featuredPlants.map((plant) => (
              <PlantCard key={plant.slug} plant={plant} />
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <Link href="/categories" className={styles.ctaBtn} style={{ padding: "12px 28px" }}>
              Explore All Plants →
            </Link>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section">
        <div className="container">
          <h2 className={styles.sectionTitle}>Our Botanical Standards</h2>
          <p className={styles.sectionSubtitle}>
            Every single plant leaves our nursery after meeting strict health, root structure, and foliage standards.
          </p>

          <div className={styles.valuesGrid}>
            {/* Value 1 */}
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>🌱</div>
              <h3 className={styles.valueTitle}>Grown in Organic Soil</h3>
              <p className={styles.valueDesc}>
                We do not use cheap peat moss fillers. Our plants are cultivated in nutrient-rich compost, coco-peat, and native soil mixes for sustainable growth.
              </p>
            </div>
            {/* Value 2 */}
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>🧑‍⚕️</div>
              <h3 className={styles.valueTitle}>Plant Doctor Advice</h3>
              <p className={styles.valueDesc}>
                Get lifelong access to our master horticulturists. Have a question about a yellowing leaf or watering issue? We are just a phone call away.
              </p>
            </div>
            {/* Value 3 */}
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>📦</div>
              <h3 className={styles.valueTitle}>Safe Doorstep Delivery</h3>
              <p className={styles.valueDesc}>
                We wrap pots in secure eco-friendly mesh and corrugated boxes. Your plant arrives safe, hydrated, and ready to decorate your spaces.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials Section */}
      <section className={`${styles.testimonials} section`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Loved by Plant Parents</h2>
          <p className={styles.sectionSubtitle}>
            Hear what our happy customers say about our plants and landscaping delivery services.
          </p>

          <div className={styles.testiGrid}>
            {/* Testimonial 1 */}
            <div className={styles.testiCard}>
              <div className={styles.stars}>★★★★★</div>
              <p className={styles.quote}>
                "The Monstera Deliciosa I bought from Radheshyam is thriving! The leaves are huge, and the soil mix it came with was so nutrient-dense. I didn't even need to repot it for six months."
              </p>
              <div className={styles.testiAuthor}>
                <div className={styles.avatar}>AP</div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>Aarav Patel</span>
                  <span className={styles.authorTitle}>Ahmedabad</span>
                </div>
              </div>
            </div>
            {/* Testimonial 2 */}
            <div className={styles.testiCard}>
              <div className={styles.stars}>★★★★★</div>
              <p className={styles.quote}>
                "We hired Shree Radheshyam Nursery for our office garden landscaping. Their plant selection is outstanding, and their knowledge of native species saved us water and maintenance costs."
              </p>
              <div className={styles.testiAuthor}>
                <div className={styles.avatar}>RS</div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>Riya Shah</span>
                  <span className={styles.authorTitle}>Landscape Designer</span>
                </div>
              </div>
            </div>
            {/* Testimonial 3 */}
            <div className={styles.testiCard}>
              <div className={styles.stars}>★★★★★</div>
              <p className={styles.quote}>
                "Arogya Van near Statue of Unity is a masterpiece, and knowing that Radheshyam Nursery was a key supplier of their plants shows their ultimate scale and quality standard."
              </p>
              <div className={styles.testiAuthor}>
                <div className={styles.avatar}>VJ</div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>Vijay Joshi</span>
                  <span className={styles.authorTitle}>Botanist</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className={styles.ctaBanner}>
        <div className={styles.bannerContent}>
          <h2 className={styles.bannerTitle}>Have a Custom Gardening Need?</h2>
          <p className={styles.bannerDesc}>
            Whether you want custom indoor setups, wholesale supply for landscaping, or bulk plant requirements, we provide tailor-made options.
          </p>
          <Link href="/contact" className={styles.bannerCta}>
            Get Free Consultancy →
          </Link>
        </div>
      </section>
    </>
  );
}
