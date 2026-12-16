import BrochureViewer from "@/app/components/BrochureViewer";
import { brochureDocument, brochurePages } from "@/app/content/brochure";
import styles from "./Brochure.module.css";

export default function Brochure() {
  return (
    <section
      className={styles.brochure}
      id="brochure"
      aria-labelledby="brochure-heading"
      tabIndex={-1}
    >
      <div className={styles.atmosphere} aria-hidden="true" />
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.titleBlock}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true" />
              Official student handbook
            </p>
            <h2 className={styles.heading} id="brochure-heading">
              Student <span>brochure.</span>
            </h2>
          </div>
          <div className={styles.metaBlock}>
            <p className={styles.subtitle}>
              Browse all ten pages of the Exodia 4.0 handbook or save a compact
              copy for offline reading.
            </p>
            <a
              className={styles.downloadLink}
              href={brochureDocument.href}
              download={brochureDocument.filename}
            >
              <span>Download brochure</span>
              <span className={styles.downloadMeta}>
                {brochureDocument.sizeLabel}
              </span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" />
              </svg>
            </a>
          </div>
        </header>

        <BrochureViewer
          pages={brochurePages}
          downloadHref={brochureDocument.href}
          downloadFilename={brochureDocument.filename}
          downloadSizeLabel={brochureDocument.sizeLabel}
        />
      </div>
    </section>
  );
}
