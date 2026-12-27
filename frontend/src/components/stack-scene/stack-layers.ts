/**
 * The layers of the hero's 3D stack, top to bottom. Kept apart from the three.js
 * scene so the hero's layer buttons can read the labels without pulling three.js
 * into the main bundle.
 */
export const stackLayers = [
  { key: "product", label: "Web and mobile", color: "#9DB2FF" },
  { key: "ai", label: "AI and agents", color: "#B49BFF" },
  { key: "chain", label: "Blockchain", color: "#7FD8F0" },
  { key: "cloud", label: "Cloud and APIs", color: "#6F8CFF" },
] as const;

export type StackLayerKey = (typeof stackLayers)[number]["key"];
