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

type FlipState = {
  readonly outgoingIndex: number;
  readonly direction: 1 | -1;
  readonly key: number;
};

const FLIP_DURATION_MS = 360;

export default function BrochureCodex({
  pages,
  downloadHref,
  downloadFilename,
  downloadSizeLabel,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [loadedSrcs, setLoadedSrcs] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const flipKeyRef = useRef(0);
  const preloadedRef = useRef<Set<string>>(new Set());
  const pointerStartXRef = useRef<number | null>(null);
  const suppressOpenRef = useRef(false);

  const active = pages[activeIndex];
  const outgoing = flipState ? pages[flipState.outgoingIndex] : null;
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
    let cancelled = false;
    for (const offset of [-1, 1, 2]) {
      const neighbor =
        pages[(activeIndex + offset + pages.length) % pages.length];
      if (preloadedRef.current.has(neighbor.src)) continue;
      preloadedRef.current.add(neighbor.src);
      const img = new window.Image();
      img.decoding = "async";
      img.src = neighbor.src;
      const decodePromise =
        typeof img.decode === "function" ? img.decode() : Promise.resolve();
      void decodePromise.then(
        () => {
          if (!cancelled) markLoaded(neighbor.src);
        },
        () => {
          /* Ignore decode errors; browser falls back to normal image load. */
        },
      );
    }
    return () => {
      cancelled = true;
    };
  }, [activeIndex, pages]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

  const turnToPage = (targetIndex: number, explicitDirection?: 1 | -1) => {
    const normalized = (targetIndex + pages.length) % pages.length;
    if (normalized === activeIndex) return;

    const direction: 1 | -1 =
      explicitDirection ?? (normalized > activeIndex ? 1 : -1);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }

    if (!prefersReducedMotion) {
      flipKeyRef.current += 1;
      setFlipState({
        outgoingIndex: activeIndex,
        direction,
        key: flipKeyRef.current,
      });
      flipTimerRef.current = window.setTimeout(() => {
        setFlipState(null);
        flipTimerRef.current = null;
      }, FLIP_DURATION_MS);
    } else {
      setFlipState(null);
    }

    setActiveIndex(normalized);
  };

  const openLightbox = (trigger: HTMLElement) => {
    returnFocusRef.current = trigger;
    setIsLightboxOpen(true);
  };

  const basePage =
    flipState?.direction === -1 && outgoing ? outgoing : active;
  const turningPage =
    flipState?.direction === 1
      ? outgoing
      : flipState?.direction === -1
        ? active
        : null;

  return (
    <div className={styles.viewer}>
      <div
        className={styles.folioFrame}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            turnToPage(activeIndex - 1, -1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            turnToPage(activeIndex + 1, 1);
          }
        }}
      >
        <div className={styles.folioTopbar}>
          <div className={styles.folioMeta}>
            <p className={styles.chapterMark}>
              <span className={styles.chapterGem} aria-hidden="true" />
              <span>
                {activeIndex === 0
                  ? "Frontispiece"
                  : `Chapter ${String(activeIndex).padStart(2, "0")}`}
              </span>
            </p>
            <p className={styles.folioTitle}>
              <span className={styles.folioIndex}>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(pages.length).padStart(2, "0")}
              </span>
              <span className={styles.folioName}>{active.title}</span>
            </p>
          </div>
          <div className={styles.folioActions}>
            <a
              className={styles.downloadAction}
              href={downloadHref}
              download={downloadFilename}
            >
              <span>PDF</span>
              <span className={styles.downloadSize}>{downloadSizeLabel}</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" />
              </svg>
            </a>
            <button
              className={styles.expandButton}
              type="button"
              onClick={(event) => openLightbox(event.currentTarget)}
              aria-label={`Open ${active.title} in full-screen reader`}
            >
              <span>Full view</span>
              <span className={styles.expandIcon} aria-hidden="true">
                ↗
              </span>
            </button>
          </div>
        </div>

        <div className={styles.bookDesk}>
          <button
            className={styles.sheetButton}
            type="button"
            onPointerDown={(event) => {
              pointerStartXRef.current = event.clientX;
              suppressOpenRef.current = false;
            }}
            onPointerUp={(event) => {
              if (pointerStartXRef.current === null) return;
              const delta = event.clientX - pointerStartXRef.current;
              pointerStartXRef.current = null;
              if (Math.abs(delta) > 42) {
                suppressOpenRef.current = true;
                turnToPage(
                  activeIndex + (delta < 0 ? 1 : -1),
                  delta < 0 ? 1 : -1,
                );
              }
            }}
            onPointerCancel={() => {
              pointerStartXRef.current = null;
            }}
            onClick={(event) => {
              if (suppressOpenRef.current) {
                suppressOpenRef.current = false;
                return;
              }
              openLightbox(event.currentTarget);
            }}
            aria-label={`Inspect brochure page ${activeIndex + 1}: ${active.title}`}
          >
            <div className={styles.sheetStage} aria-busy={!isImageLoaded}>
              {!isImageLoaded && (
                <span className={styles.loadingSheet} role="status">
                  Loading page<span aria-hidden="true">…</span>
                </span>
              )}

              <Image
                key={basePage.id}
                className={`${styles.sheetImage} ${basePage.id === active.id && !isImageLoaded ? styles.imagePending : ""}`}
                src={basePage.src}
                alt={basePage.alt}
                width={basePage.width}
                height={basePage.height}
                sizes="(min-width: 900px) 520px, 92vw"
                loading={activeIndex === 0 ? "eager" : "lazy"}
                decoding="async"
                onLoad={() => markLoaded(basePage.src)}
                unoptimized
              />

              {flipState && turningPage && (
                <div
                  key={`flip-${flipState.key}`}
                  className={`${styles.flipLeaf} ${
                    flipState.direction === 1
                      ? styles.flipForward
                      : styles.flipBackward
                  }`}
                  aria-hidden="true"
                >
                  <Image
                    className={styles.flipImage}
                    src={turningPage.src}
                    alt=""
                    width={turningPage.width}
                    height={turningPage.height}
                    sizes="(min-width: 900px) 520px, 92vw"
                    loading="eager"
                    decoding="async"
                    unoptimized
                  />
                  <span className={styles.leafShade} />
                </div>
              )}

              {flipState && (
                <span
                  key={`shadow-${flipState.key}`}
                  className={`${styles.spineShadow} ${
                    flipState.direction === 1
                      ? styles.spineShadowForward
                      : styles.spineShadowBackward
                  }`}
                  aria-hidden="true"
                />
              )}
            </div>
            <span className={styles.sheetHint}>
              Tap page to open full view · Swipe or use arrows to flip
            </span>
          </button>
        </div>

        <nav className={styles.pageDots} aria-label="Jump to brochure page">
          {pages.map((page, index) => {
            const isCurrent = index === activeIndex;
            return (
              <button
                key={page.id}
                type="button"
                className={`${styles.dotButton} ${isCurrent ? styles.dotActive : ""}`}
                onClick={() => turnToPage(index)}
                aria-label={`Page ${index + 1}: ${page.title}`}
                aria-current={isCurrent ? "page" : undefined}
                title={`${index === 0 ? "Cover" : `Page ${page.pageNumber}`}: ${page.title}`}
              >
                <span className={styles.dotIndicator} aria-hidden="true" />
              </button>
            );
          })}
        </nav>

        <div className={styles.stageControls}>
          <button
            className={styles.navButton}
            type="button"
            onClick={() => turnToPage(activeIndex - 1, -1)}
            aria-label="Previous brochure page"
          >
            <span className={styles.navArrow} aria-hidden="true">
              ←
            </span>
            <span>Previous</span>
          </button>
          <p className={styles.stageHint}>
            {active.summary}
          </p>
          <button
            className={styles.navButton}
            type="button"
            onClick={() => turnToPage(activeIndex + 1, 1)}
            aria-label="Next brochure page"
          >
            <span>Next</span>
            <span className={styles.navArrow} aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>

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
            const dir = event.key === "ArrowRight" ? 1 : -1;
            turnToPage(activeIndex + dir, dir);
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
              <button
                type="button"
                onClick={() => turnToPage(activeIndex - 1, -1)}
              >
                <span aria-hidden="true">←</span>Previous
              </button>
              <p>
                Arrow keys to turn pages<span aria-hidden="true"> · </span>Esc to
                close
              </p>
              <button
                type="button"
                onClick={() => turnToPage(activeIndex + 1, 1)}
              >
                Next<span aria-hidden="true">→</span>
              </button>
            </nav>
          </div>
        )}
      </dialog>
    </div>
  );
}
