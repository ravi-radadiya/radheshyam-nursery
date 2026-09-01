import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import PlantCard from "@/components/PlantCard";
import plantsData from "@/data/plants.json";

// Required for Next.js Static Export dynamic routes
export function generateStaticParams() {
  return plantsData.map((plant) => ({
    slug: plant.slug,
  }));
}

export default async function PlantDetail({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const plant = plantsData.find((p) => p.slug === slug);

  if (!plant) {
    return (
      <div style={{ textAlign: "center", padding: "100px 24px" }}>
        <h1 style={{ fontFamily: "var(--font-heading)", color: "var(--primary)" }}>Plant Not Found</h1>
        <p style={{ margin: "20px 0", color: "var(--text-muted)" }}>
          The plant specimen you are looking for does not exist in our catalog.
        </p>
        <Link href="/categories" style={{ background: "var(--primary)", color: "var(--bg-warm)", padding: "10px 24px", borderRadius: "20px", display: "inline-block" }}>
          Back to Categories
        </Link>
      </div>
    );
  }

  // Get up to 3 recommended plants from the same category or general list
  const recommendedPlants = plantsData
    .filter((p) => p.slug !== plant.slug)
    .filter((p) => p.category === plant.category || p.category === "indoor")
    .slice(0, 3);

  return (
    <>
      <section className={styles.detailSection}>
        <div className="container">
          {/* Back button */}
          <Link href="/categories" className={styles.backBtn}>
            ← Back to Plant Catalog
          </Link>

          {/* Plant Detail Grid */}
          <div className={styles.grid}>
            {/* Left Column: Image */}
            <div className={styles.imageWrapper}>
              <Image
                src={plant.image}
                alt={plant.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* Right Column: Info */}
            <div className={styles.infoContent}>
              <span className={styles.categoryLabel}>{plant.categoryLabel}</span>
              <h1 className={styles.title}>{plant.name}</h1>
              <p className={styles.sciName}>{plant.scientificName}</p>

              <span className={styles.price}>₹{plant.price}</span>

              <p className={styles.description}>{plant.description}</p>

              {/* Care Metrics Grid */}
              <div className={styles.careGrid}>
                {/* Metric 1: Water */}
                <div className={styles.careCard}>
                  <span className={styles.careIcon}>💧</span>
                  <div className={styles.careText}>
                    <span className={styles.careTitle}>Water</span>
                    <span className={styles.careValue}>{plant.water}</span>
                  </div>
                </div>

                {/* Metric 2: Sunlight */}
                <div className={styles.careCard}>
                  <span className={styles.careIcon}>☀️</span>
                  <div className={styles.careText}>
                    <span className={styles.careTitle}>Sunlight</span>
                    <span className={styles.careValue}>{plant.sunlight}</span>
                  </div>
                </div>

                {/* Metric 3: Temp */}
                <div className={styles.careCard}>
                  <span className={styles.careIcon}>🌡️</span>
                  <div className={styles.careText}>
                    <span className={styles.careTitle}>Temperature</span>
                    <span className={styles.careValue}>{plant.temperature}</span>
                  </div>
                </div>

                {/* Metric 4: Pet Safety */}
                <div className={styles.careCard}>
                  <span className={styles.careIcon}>🐾</span>
                  <div className={styles.careText}>
                    <span className={styles.careTitle}>Pet Safety</span>
                    <span className={styles.careValue}>
                      {plant.petFriendly ? "Pet Friendly (Safe)" : "Toxic (Keep Away)"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Potting and Maintenance Guidelines */}
              <div className={styles.pottingCard}>
                <h3 className={styles.pottingTitle}>Soil & Potting Recommendation</h3>
                <p className={styles.pottingText}>
                  We recommend potting {plant.name} in a well-draining container with drainage holes. Use an organic soil mix containing 40% compost, 30% coco-peat, and 30% perlite/native soil. Keep the soil airy to allow root aeration.
                </p>
              </div>

              {/* Inquire Button */}
              <div className={styles.contactCTA}>
                <Link
                  href={`/contact?plant=${plant.slug}`}
                  className={styles.inquireBtn}
                >
                  ✉ Inquire About This Plant
                </Link>
                <a
                  href={`https://wa.me/919725945767?text=Hi%20Shree%20Radheshyam%20Nursery,%20I%20am%20interested%20in%20inquiring%20about%20the%20${encodeURIComponent(plant.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inquireBtn}
                  style={{ backgroundColor: "#25D366" }}
                >
                  💬 WhatsApp Chat
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Plants Slider */}
      <section className={styles.recommendedSection}>
        <div className="container">
          <h2 className={styles.recommendedTitle}>You May Also Like</h2>
          <div className={styles.recommendedGrid}>
            {recommendedPlants.map((recPlant) => (
              <PlantCard key={recPlant.slug} plant={recPlant} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
