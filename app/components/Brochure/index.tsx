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
      <div className={styles.atmosphere} aria-hidden="true">
        <span className={styles.star} />
        <span className={styles.star} />
        <span className={styles.star} />
      </div>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.titleBlock}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              <span className={styles.eyebrowIcon} aria-hidden="true">
                ✦
              </span>
              The Official Handbook
            </p>
            <h2 className={styles.heading} id="brochure-heading">
              <span className={styles.headingTop}>Student</span>
              <span className={styles.headingMain}>
                bro<span className={styles.headingAccent}>chure.</span>
              </span>
            </h2>
            <p className={styles.tagline}>
              Everything a curious mind needs before the gates open.
            </p>
          </div>
          <div className={styles.metaBlock}>
            <p className={styles.subtitle}>
              Turn through the ten-page handbook of Exodia 4.0 &mdash; from the
              story behind the gala to the people you can reach.
            </p>
            <a
              className={styles.downloadLink}
              href={brochureDocument.href}
              download={brochureDocument.filename}
            >
              <span className={styles.downloadSeal} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 3v11m0 0-4-4m4 4 4-4M5 19h14" />
                </svg>
              </span>
              <span className={styles.downloadText}>
                <span className={styles.downloadLabel}>Keep a copy</span>
                <span className={styles.downloadMeta}>
                  {brochureDocument.sizeLabel}
                </span>
              </span>
            </a>
          </div>
        </header>

        <div className={styles.viewerShell}>
          <div className={styles.shellCorner} data-corner="tl" aria-hidden="true" />
          <div className={styles.shellCorner} data-corner="tr" aria-hidden="true" />
          <div className={styles.shellCorner} data-corner="bl" aria-hidden="true" />
          <div className={styles.shellCorner} data-corner="br" aria-hidden="true" />
          <p className={styles.shellLabel}>
            <span aria-hidden="true">—</span> Exodia 4.0 · Restricted reading, gladly permitted{" "}
            <span aria-hidden="true">—</span>
          </p>
          <BrochureViewer
            pages={brochurePages}
            downloadHref={brochureDocument.href}
            downloadFilename={brochureDocument.filename}
            downloadSizeLabel={brochureDocument.sizeLabel}
          />
        </div>
      </div>
    </section>
  );
}
