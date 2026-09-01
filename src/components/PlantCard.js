import Link from "next/link";
import Image from "next/image";
import styles from "./PlantCard.module.css";

export default function PlantCard({ plant }) {
  return (
    <div className={styles.card}>
      {/* Category Tag Badge */}
      <span
        className={`${styles.badge} ${
          plant.category === "rare" ? styles.badgeRare : ""
        }`}
      >
        {plant.categoryLabel}
      </span>

      {/* Image Area */}
      <div className={styles.imgWrapper}>
        <Image
          src={plant.image}
          alt={plant.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Content Area */}
      <div className={styles.content}>
        <span className={styles.sciName}>{plant.scientificName}</span>
        <h3 className={styles.title}>{plant.name}</h3>
        <p className={styles.desc}>{plant.description}</p>

        {/* Footer price & detail link */}
        <div className={styles.footer}>
          <span className={styles.price}>₹{plant.price}</span>
          <Link href={`/categories/${plant.slug}`} className={styles.btn}>
            Details →
          </Link>
        </div>
      </div>
    </div>
  );
}
