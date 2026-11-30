// Valid grid area names for `SlideMain`.
export type SlideMainArea = "h1" | "h2" | "c1" | "c2";

// Normalized `v-click` binding value per area (`false` disables click animation).
export type RevealClickValue = false | number | [number, number];

// Allowed frontmatter shapes for the `reveal` prop.
export type RevealInput =
    | string[]
    | Partial<Record<SlideMainArea, RevealClickValue | null>>;

// Resolved `v-click` binding map for all four areas.
export type RevealMap = Record<SlideMainArea, RevealClickValue>;

// Allowed `Vue` class binding shapes.
export type ClassValue = string | string[] | Record<string, boolean>;

// Per-area `class` overrides for `SlideMain`.
export type AreaClasses = Partial<Record<SlideMainArea, ClassValue>>;
