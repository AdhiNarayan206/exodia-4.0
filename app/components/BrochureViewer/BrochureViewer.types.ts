import type { BrochurePage } from "@/app/content/brochure";

export interface BrochureViewerProps {
  readonly pages: readonly BrochurePage[];
  readonly downloadHref: string;
  readonly downloadFilename: string;
  readonly downloadSizeLabel: string;
}
