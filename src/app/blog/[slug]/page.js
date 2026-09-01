import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import blogData from "@/data/blog.json";

// Required for Next.js Static Export dynamic routes
export function generateStaticParams() {
  return blogData.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostDetail({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const post = blogData.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div style={{ textAlign: "center", padding: "100px 24px" }}>
        <h1 style={{ fontFamily: "var(--font-heading)", color: "var(--primary)" }}>Article Not Found</h1>
        <p style={{ margin: "20px 0", color: "var(--text-muted)" }}>
          The article you are looking for does not exist in our archives.
        </p>
        <Link href="/blog" style={{ background: "var(--primary)", color: "var(--bg-warm)", padding: "10px 24px", borderRadius: "20px", display: "inline-block" }}>
          Back to Care Guides
        </Link>
      </div>
    );
  }

  // Simple parser to render paragraphs, list items, and subheadings
  const renderContent = (content) => {
    return content.split("\n\n").map((block, idx) => {
      if (block.startsWith("###")) {
        return (
          <h3 key={idx} className={styles.heading}>
            {block.replace("###", "").trim()}
          </h3>
        );
      }
      if (block.startsWith("1.") || block.startsWith("-")) {
        const items = block.split("\n").map((item) => {
          // Remove number/dash list prefix
          const cleanItem = item.replace(/^\d+\.\s+|^-\s+/, "").trim();
          // Render bold titles inside list items if any
          const boldMatch = cleanItem.match(/\*\*(.*?)\*\*(.*)/);
          if (boldMatch) {
            return (
              <li key={item}>
                <strong>{boldMatch[1]}</strong>{boldMatch[2]}
              </li>
            );
          }
          return <li key={item}>{cleanItem}</li>;
        });
        return block.startsWith("1.") ? (
          <ol key={idx}>{items}</ol>
        ) : (
          <ul key={idx}>{items}</ul>
        );
      }
      return <p key={idx}>{block}</p>;
    });
  };

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.articleWrapper}>
          {/* Back button */}
          <Link href="/blog" className={styles.backBtn}>
            ← Back to Care Guides
          </Link>

          {/* Meta Info */}
          <div className={styles.meta}>
            <span>📅 {post.date}</span>
            <span>⏱ {post.readTime}</span>
          </div>

          {/* Title */}
          <h1 className={styles.title}>{post.title}</h1>

          {/* Featured Image */}
          <div className={styles.imageWrapper}>
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 750px"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Content */}
          <div className={styles.content}>{renderContent(post.content)}</div>

          {/* Author Card */}
          <div className={styles.authorCard}>
            <div className={styles.avatar}>🌱</div>
            <div className={styles.authorInfo}>
              <span className={styles.authorName}>{post.author}</span>
              <span className={styles.authorTitle}>Radheshyam Horticultural Expert</span>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "4px" }}>
                Our team shares certified advice to keep your plants thriving, based on 50+ years of nursery cultivation experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
