// Valid grid area names for `SlideMain`.
export type SlideMainArea =
    | "h1"
    | "h2"
    | "c1"
    | "c2";

// Valid corner anchors for `SlideSource`.
export type SlideSourceCorner =
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right";

// Normalized `v-click` binding value per area (`false` disables click animation).
export type RevealClickValue = false | number | [number, number];

// Allowed frontmatter shapes for the `reveal` prop.
export type RevealInput =
    | string[]
    | Partial<Record<SlideMainArea, RevealClickValue | null>>;

// Resolved `v-click` binding map for all four areas.
export type RevealMap = Record<SlideMainArea, RevealClickValue>;

// Allowed `Vue` class binding shapes.
export type ClassValue =
    | string
    | (ClassValue | false | null | undefined)[]
    | Record<string, boolean>;

// Per-area `class` overrides for `SlideMain`.
export type AreaClasses = Partial<Record<SlideMainArea, ClassValue>>;
