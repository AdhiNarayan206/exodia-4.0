import Image from "next/image";
import Link from "next/link";
import styles from "./BrochureCallout.module.css";

export default function BrochureCallout() {
  return (
    <aside className={styles.section} aria-labelledby="brochure-callout-title">
      <div className={styles.inner}>
        <Link className={styles.card} href="/brochure">
          <span className={styles.coverFrame} aria-hidden="true">
            <Image
              className={styles.coverImage}
              src="/images/brochure/page-01-thumb.webp"
              alt=""
              width={112}
              height={158}
              loading="lazy"
              unoptimized
            />
          </span>

          <span className={styles.head}>
            <h2 className={styles.title} id="brochure-callout-title">
              Student <span>brochure.</span>
            </h2>
            <span className={styles.meta}>10 pages · 1.9 MB PDF</span>
          </span>

          <p className={styles.description}>
            Event overview, three technical stacks, past highlights, and
            coordinator contacts.
          </p>

          <span className={styles.cta}>
            <span className={styles.ctaLabel}>Read brochure</span>
            <span className={styles.ctaDisc} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
              <svg
                className={styles.arrowCopy}
                viewBox="0 0 24 24"
                fill="none"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </span>
          </span>
        </Link>
      </div>
    </aside>
  );
}
