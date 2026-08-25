/** Figma layout guide values — mirrored from app/styles/tokens.css and lib/bealls/v2/layout.ts. */
export const FIGMA_GUIDES = {
  artboardWidth: 1440,
  contentInset: 60,
  contentWidth: 1320,
  railWidth: 213,
  columns: 12,
  /** Overlay column counts by viewport (desktop / tablet portrait / mobile). */
  columnsDesktop: 12,
  columnsTablet: 8,
  columnsMobile: 4,
  contentColumnStart: 2,
  contentColumnCount: 8,
  layoutGuideWidth: 754,
  panelWidth: 1268,
  kopGridWidth: 874,
  kopGridHeight: 478,
  copyColumnStart: 6,
  copyColumnCount: 2,
  copyOffset: (5 / 12) * 1440,
  copyWidth: (2 / 12) * 1440,
  navHomeColumn: 4,
  navCaseStudiesColumn: 5,
  navWordmarkColumns: [6, 7],
  navArchiveColumn: 8,
  navAboutColumn: 9,
} as const;

export const LAYOUT_GRID_STORAGE_KEY = "portfolio-layout-grid";
