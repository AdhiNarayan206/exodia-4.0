import type { Metadata } from "next";
import Link from "next/link";
import BrochureCodex from "@/app/components/BrochureCodex";
import { brochureDocument, brochurePages } from "@/app/content/brochure";
import styles from "./brochure.module.css";

export const metadata: Metadata = {
  title: "Student Brochure",
  description:
    "Browse the official Exodia 4.0 student brochure — event overview, technical stacks, highlights, and coordinator contacts.",
  alternates: { canonical: "/brochure" },
};

export default function BrochurePage() {
  return (
    <main className={styles.page} id="main">
      <div className={styles.atmosphere} aria-hidden="true" />

      <div className={styles.inner}>
        <nav className={styles.topbar} aria-label="Brochure navigation">
          <Link className={styles.backLink} href="/">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M19 12H5m0 0 5-5m-5 5 5 5" />
            </svg>
            <span>Back to Exodia</span>
          </Link>

          <div className={styles.topbarActions}>
            <span className={styles.editionMeta}>
              6–7 Feb 2027 · CEC Chengannur
            </span>
            <Link className={styles.registerLink} href="/register">
              <span>Register</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </nav>

        <header className={styles.header}>
          <div className={styles.titleBlock}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true" />
              Official handbook
            </p>
            <h1 className={styles.title}>
              Student <span>brochure.</span>
            </h1>
          </div>

          <div className={styles.headerMeta}>
            <p className={styles.lede}>
              Ten pages covering Exodia 4.0 — event overview, the three
              technical stacks, past highlights, and coordinator contacts.
            </p>
            <a
              className={styles.downloadButton}
              href={brochureDocument.href}
              download={brochureDocument.filename}
            >
              <span>Download PDF</span>
              <span className={styles.downloadSize}>
                {brochureDocument.sizeLabel}
              </span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" />
              </svg>
            </a>
          </div>
        </header>

        <BrochureCodex
          pages={brochurePages}
          downloadHref={brochureDocument.href}
          downloadFilename={brochureDocument.filename}
          downloadSizeLabel={brochureDocument.sizeLabel}
        />

        <footer className={styles.footer}>
          <p>Exodia 4.0 · All Kerala Technical Learning Gala</p>
          <div className={styles.footerLinks}>
            <Link href="/#schedule">Schedule</Link>
            <Link href="/#stacks">Stacks</Link>
            <Link href="/register">Register</Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
