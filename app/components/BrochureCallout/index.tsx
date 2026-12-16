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

          <span className={styles.copy}>
            <h2 className={styles.title} id="brochure-callout-title">
              Student <span>brochure.</span>
            </h2>
            <p className={styles.description}>
              Ten pages covering the Exodia 4.0 overview, three technical
              stacks, highlights, and coordinator contacts — plus a compact 1.9 MB
              PDF download.
            </p>
          </span>

          <span className={styles.cta}>
            <span>Read brochure</span>
            <span className={styles.ctaArrow} aria-hidden="true">
              ↗
            </span>
          </span>
        </Link>
      </div>
    </aside>
  );
}
