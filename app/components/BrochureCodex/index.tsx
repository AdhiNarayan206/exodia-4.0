"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { BrochurePage } from "@/app/content/brochure";
import styles from "./BrochureCodex.module.css";

type Props = {
  readonly pages: readonly BrochurePage[];
  readonly downloadHref: string;
  readonly downloadFilename: string;
  readonly downloadSizeLabel: string;
};

export default function BrochureCodex({
  pages,
  downloadHref,
  downloadFilename,
  downloadSizeLabel,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [loadedSrcs, setLoadedSrcs] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = pages[activeIndex];
  const isImageLoaded = loadedSrcs.has(active.src);

  const markLoaded = (src: string) => {
    setLoadedSrcs((prev) => {
      if (prev.has(src)) return prev;
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  };

  useEffect(() => {
    if (isLightboxOpen && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    for (const direction of [-1, 1]) {
      const neighbor =
        pages[(activeIndex + direction + pages.length) % pages.length];
      const img = new window.Image();
      img.src = neighbor.src;
    }
  }, [activeIndex, pages]);

  const selectPage = (nextIndex: number) => {
    const normalized = (nextIndex + pages.length) % pages.length;
    setActiveIndex(normalized);
    thumbRefs.current[normalized]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  };

  const openLightbox = (trigger: HTMLElement) => {
    returnFocusRef.current = trigger;
    setIsLightboxOpen(true);
  };

  return (
    <div className={styles.viewer}>
      <div className={styles.stageColumn}>
        <div
          className={styles.folioFrame}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              selectPage(activeIndex - 1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              selectPage(activeIndex + 1);
            }
          }}
        >
          <div className={styles.folioTopbar}>
            <div className={styles.folioMeta}>
              <span className={styles.folioIndex}>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(pages.length).padStart(2, "0")}
              </span>
              <h2 className={styles.folioName}>{active.title}</h2>
            </div>
            <button
              className={styles.expandButton}
              type="button"
              onClick={(event) => openLightbox(event.currentTarget)}
              aria-label={`Open ${active.title} in full-screen reader`}
            >
              <span>Full screen</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <button
            className={styles.sheetButton}
            type="button"
            onClick={(event) => openLightbox(event.currentTarget)}
            aria-label={`Inspect brochure page ${activeIndex + 1}: ${active.title}`}
          >
            <div className={styles.sheetStage} aria-busy={!isImageLoaded}>
              {!isImageLoaded && (
                <span className={styles.loadingSheet} role="status">
                  Loading page<span aria-hidden="true">…</span>
                </span>
              )}
              <Image
                key={active.id}
                className={`${styles.sheetImage} ${!isImageLoaded ? styles.imagePending : ""}`}
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                sizes="(min-width: 900px) 520px, 92vw"
                loading={activeIndex === 0 ? "eager" : "lazy"}
                onLoad={() => markLoaded(active.src)}
                unoptimized
              />
            </div>
          </button>

          <div className={styles.stageControls}>
            <button
              className={styles.navButton}
              type="button"
              onClick={() => selectPage(activeIndex - 1)}
              aria-label="Previous brochure page"
            >
              <span aria-hidden="true">←</span>
              <span>Previous</span>
            </button>
            <p className={styles.stageHint}>
              Click page to zoom<span aria-hidden="true"> · </span>Arrow keys
            </p>
            <button
              className={styles.navButton}
              type="button"
              onClick={() => selectPage(activeIndex + 1)}
              aria-label="Next brochure page"
            >
              <span>Next</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>

      <aside className={styles.indexColumn} aria-label="Brochure contents">
        <div className={styles.indexPanel}>
          <div className={styles.indexHeader}>
            <p className={styles.indexEyebrow}>Contents</p>
            <p className={styles.indexCount}>
              {String(pages.length).padStart(2, "0")} Pages · WebP
            </p>
          </div>

          <ol className={styles.pageList}>
            {pages.map((page, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={page.id} className={styles.pageItem}>
                  <button
                    ref={(el) => {
                      thumbRefs.current[index] = el;
                    }}
                    type="button"
                    className={`${styles.pageCard} ${isActive ? styles.pageCardActive : ""}`}
                    onClick={() => selectPage(index)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span className={styles.thumbFrame}>
                      <Image
                        className={styles.thumbImage}
                        src={page.thumbnail}
                        alt=""
                        width={280}
                        height={396}
                        loading="lazy"
                        unoptimized
                      />
                    </span>
                    <span className={styles.pageCopy}>
                      <span className={styles.pageTag}>
                        {index === 0 ? "Cover" : `Page ${page.pageNumber}`}
                      </span>
                      <span className={styles.pageTitle}>{page.title}</span>
                      <span className={styles.pageSummary}>{page.summary}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-labelledby="brochure-lightbox-title"
        onClose={() => {
          setIsLightboxOpen(false);
          returnFocusRef.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.target === event.currentTarget &&
            (event.clientX < rect.left ||
              event.clientX > rect.right ||
              event.clientY < rect.top ||
              event.clientY > rect.bottom)
          ) {
            event.currentTarget.close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            event.stopPropagation();
            selectPage(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
          }
        }}
      >
        {isLightboxOpen && (
          <div className={styles.lightboxContent}>
            <header className={styles.lightboxHeader}>
              <p className={styles.lightboxKicker}>
                Exodia 4.0 · Student Brochure
              </p>
              <div className={styles.lightboxActions}>
                <a
                  className={styles.lightboxDownload}
                  href={downloadHref}
                  download={downloadFilename}
                >
                  <span>Download</span>
                  <span aria-hidden="true">({downloadSizeLabel})</span>
                </a>
                <button
                  className={styles.close}
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close brochure reader"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>
            </header>

            <figure className={styles.lightboxFigure}>
              <div className={styles.lightboxStage} aria-busy={!isImageLoaded}>
                {!isImageLoaded && (
                  <span className={styles.loadingSheet} role="status">
                    Loading page<span aria-hidden="true">…</span>
                  </span>
                )}
                <Image
                  key={`lightbox-${active.id}`}
                  className={`${styles.fullImage} ${!isImageLoaded ? styles.imagePending : ""}`}
                  src={active.src}
                  alt={active.alt}
                  width={active.width}
                  height={active.height}
                  loading="eager"
                  onLoad={() => markLoaded(active.src)}
                  unoptimized
                />
              </div>
              <figcaption className={styles.lightboxCaption}>
                <h2 id="brochure-lightbox-title">{active.title}</h2>
                <p aria-live="polite" aria-atomic="true">
                  {String(activeIndex + 1).padStart(2, "0")}{" "}
                  <span>/ {String(pages.length).padStart(2, "0")}</span>
                </p>
              </figcaption>
            </figure>

            <nav
              className={styles.lightboxNav}
              aria-label="Browse brochure pages"
            >
              <button type="button" onClick={() => selectPage(activeIndex - 1)}>
                <span aria-hidden="true">←</span>Previous
              </button>
              <p>
                Arrow keys to turn pages<span aria-hidden="true"> · </span>Esc to
                close
              </p>
              <button type="button" onClick={() => selectPage(activeIndex + 1)}>
                Next<span aria-hidden="true">→</span>
              </button>
            </nav>
          </div>
        )}
      </dialog>
    </div>
  );
}
