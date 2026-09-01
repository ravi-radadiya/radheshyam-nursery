import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import blogData from "@/data/blog.json";

export default function Blog() {
  const featuredPost = blogData[0];
  const otherPosts = blogData.slice(1);

  return (
    <>
      {/* Blog Header */}
      <section className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>Plant Care Guides & Blog</h1>
          <p className={styles.subtitle}>
            Read step-by-step horticultural advice, soil formulations, pest remedies, and guidelines from our expert team.
          </p>
        </div>
      </section>

      <section className={`${styles.section} container`}>
        {/* Featured Post */}
        {featuredPost && (
          <div className={styles.featuredCard}>
            <div className={styles.featuredImgWrapper}>
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className={styles.featuredContent}>
              <div className={styles.meta}>
                <span>📅 {featuredPost.date}</span>
                <span>⏱ {featuredPost.readTime}</span>
              </div>
              <h2 className={styles.postTitle}>{featuredPost.title}</h2>
              <p className={styles.excerpt}>{featuredPost.excerpt}</p>
              <Link href={`/blog/${featuredPost.slug}`} className={styles.readMoreBtn}>
                Read Full Guide →
              </Link>
            </div>
          </div>
        )}

        {/* Blog Post Grid */}
        <h2 style={{ fontFamily: "var(--font-heading)", color: "var(--primary)", fontSize: "2rem", marginBottom: "30px" }}>
          More Care Guides
        </h2>
        <div className={styles.grid}>
          {otherPosts.map((post) => (
            <div key={post.slug} className={styles.postCard}>
              <div className={styles.postImgWrapper}>
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className={styles.postCardContent}>
                <div className={styles.meta} style={{ gap: "10px", fontSize: "0.8rem", marginBottom: "6px" }}>
                  <span>📅 {post.date}</span>
                  <span>⏱ {post.readTime}</span>
                </div>
                <h3 className={styles.postCardTitle}>{post.title}</h3>
                <p className={styles.postCardExcerpt}>{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className={styles.readMoreBtn} style={{ marginTop: "auto" }}>
                  Read Guide →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
