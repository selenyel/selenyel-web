export type DoodleSketchKind = "monogram" | "watchos" | "vascular" | "scratchpad";

export interface DoodleSpread {
  id: string;
  tabLabel: string;
  pageLeft: string;
  pageRight: string;
  title: string;
  medium: string;
  date: string;
  kind: DoodleSketchKind;
  caption: string;
  notes: string[];
  marginCallout: string;
  /** Optional drop-in scanned sketch path under /media/doodles/<file>.webp */
  imageSrc?: string;
  imageAlt?: string;
}

export const DOODLE_SPREADS: DoodleSpread[] = [
  {
    id: "monogram-geometry",
    tabLabel: "01 · Monogram",
    pageLeft: "p. 01",
    pageRight: "p. 02",
    title: "Double-track S monogram & optical arcs",
    medium: "0.35mm technical pen · dot grid",
    date: "Nov 2026",
    kind: "monogram",
    caption:
      "Constructing the Frame 18 double-ribbon S from concentric circular arcs with open inner counter channels so it stays crisp from 16px favicons up to 180px touch icons.",
    notes: [
      "Pin gradient coordinates in userSpaceOnUse so twin tracks read as one continuous folded ribbon instead of restarting inside each stroke.",
      "Open the inner gap slightly wider than mathematical symmetry—tight parallel lines fuse visually at 16×16 tab size.",
      "Pair light-mode graphite gradient and dark-mode silver gradient inside one self-adapting SVG via prefers-color-scheme.",
    ],
    marginCallout: "Optical spacing beats geometric equality below 24px.",
  },
  {
    id: "watchos-ergonomics",
    tabLabel: "02 · WatchOS",
    pageLeft: "p. 03",
    pageRight: "p. 04",
    title: "Two-tap wrist glance ergonomics",
    medium: "Graphite pencil · margin thumbnails",
    date: "Oct 2026",
    kind: "watchos",
    caption:
      "Early wrist-flow thumbnails exploring how a Direct Support Professional logs care mid-shift without breaking eye contact.",
    notes: [
      "Crossed out nested task lists and secondary confirmation dialogs—anything past 2 taps triggers watch abandonment.",
      "Elevated the single next task to full-width hit target (~48pt tall) with an inline green confirm sweep.",
      "Kept phone and web surfaces as progressive density expansions of the exact same task model.",
    ],
    marginCallout: "Glance budget <= 2s · max 2 taps · zero precision targets.",
  },
  {
    id: "vascular-bezier",
    tabLabel: "03 · Vascular",
    pageLeft: "p. 05",
    pageRight: "p. 06",
    title: "Tree-to-vessel branching & Bezier color path",
    medium: "Ink + colored pencil · geometry notes",
    date: "Nov 2026",
    kind: "vascular",
    caption:
      "Geometry and color-space doodle behind Dioscorium Web's morph from Murray's-Law botanical branches into coronary arterial bifurcations.",
    notes: [
      "Murray's Law (r0³ = r1³ + r2³) governs both tree limbs and arterial trees—allowing one unified mathematical skeleton across both states.",
      "Direct RGB interpolation from evergreen (#224D1B) to arterial crimson (#B01717) collapses into muddy gray at t = 0.5.",
      "Routing the interpolation along a Quadratic Bezier control point in champagne gold (#D79952) keeps mid-scroll frames luminous.",
    ],
    marginCallout: "Avoid straight RGB lines between complementary hues.",
  },
  {
    id: "open-scratchpad",
    tabLabel: "04 · Sketchpad",
    pageLeft: "p. 07",
    pageRight: "p. 08",
    title: "Open blank spread — draw right in the book",
    medium: "Live HTML5 Canvas · pointer / touch / Apple Pencil",
    date: "Live page",
    kind: "scratchpad",
    caption:
      "Try sketching a wireframe, icon, or quick margin note on the left page. Pick a nib, ink tone, or grid ruling on the right—then export your spread as a PNG.",
    notes: [
      "Supports mouse, touch, and stylus input with smooth quadratic Bezier stroke interpolation and HiDPI retina scaling.",
      "Drop your own scanned Procreate or paper sketches into public/media/doodles/ and register them in data/doodles.ts to turn them into permanent spreads.",
    ],
    marginCallout: "Your strokes stay local in your browser—zero uploads.",
  },
];
