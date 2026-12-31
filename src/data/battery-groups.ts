/**
 * Verified BCI battery group dimensions (maximum overall case size,
 * length × width × height) for the groups that appear in this library's
 * car data. Checked 2026-12-31 against published charts that reproduce
 * the Battery Council International (BCI) group-size reference:
 *
 * - Series Database, "Car Battery Group Size Chart" (cites BCI group
 *   sizes PDF): https://www.seriesdatabase.com/car-battery-group-size-chart/
 * - BLUETTI US, "Battery Group Size Chart" (BCI dimensional specs,
 *   maximum overall L × W × H):
 *   https://www.bluettipower.com/blogs/knowledge/battery-group-size-chart
 * - OBD Advisor, "Battery Group Size Chart" (BCI maximum dimensions +
 *   positive-post side, incl. 140R/H4):
 *   https://obdadvisor.com/battery-group-size-chart/
 * - US Cars News, "Car Battery Sizes: BCI Group Chart" (positive-post
 *   side for 24F/35/51/51R): https://uscarsnews.com/car-battery-sizes/
 *
 * All four agree on the figures below. Individual makers' cases can be a
 * few millimetres smaller; BCI figures are the maximum for the group.
 * A group with no entry here renders "—" on the chart — never a guess.
 * Terminal side is stated as seen facing the front label / terminals
 * along the edge nearest you, per the BCI charts above.
 */

export interface BatteryGroupInfo {
  /** Reverse-page slug, e.g. "group-48". */
  slug: string;
  /** Display label, e.g. "Group 48". */
  label: string;
  /** Other standard names for the same case, e.g. "H6 / LN3". */
  alsoCalled?: string;
  /** Maximum overall dimensions, inches, L × W × H. */
  inches: string;
  /** Maximum overall dimensions, millimetres, L × W × H. */
  mm: string;
  /** Terminal layout, only where the BCI charts state it. */
  terminals: string;
}

export const BATTERY_DIMENSION_SOURCES = [
  {
    name: "Battery Council International group-size reference, via Series Database battery group size chart",
    url: "https://www.seriesdatabase.com/car-battery-group-size-chart/",
  },
  {
    name: "BCI dimensional specifications, via BLUETTI battery group size chart",
    url: "https://www.bluettipower.com/blogs/knowledge/battery-group-size-chart",
  },
  {
    name: "BCI maximum dimensions and terminal layout, via OBD Advisor battery group size chart",
    url: "https://obdadvisor.com/battery-group-size-chart/",
  },
] as const;

export const batteryGroupInfo: Record<string, BatteryGroupInfo> = {
  "group-24f": {
    slug: "group-24f", label: "Group 24F",
    inches: "10 3/4 × 6 13/16 × 9", mm: "273 × 173 × 229",
    terminals: "Top posts, positive on the right",
  },
  "group-35": {
    slug: "group-35", label: "Group 35",
    inches: "9 1/16 × 6 15/16 × 8 7/8", mm: "230 × 175 × 225",
    terminals: "Top posts, positive on the right",
  },
  "group-47": {
    slug: "group-47", label: "Group 47", alsoCalled: "H5 / LN2",
    inches: "9 9/16 × 6 15/16 × 7 1/2", mm: "242 × 175 × 190",
    terminals: "Top posts (recessed), positive on the right",
  },
  "group-48": {
    slug: "group-48", label: "Group 48", alsoCalled: "H6 / LN3",
    inches: "11 × 6 15/16 × 7 1/2", mm: "278 × 175 × 190",
    terminals: "Top posts (recessed), positive on the right",
  },
  "group-49": {
    slug: "group-49", label: "Group 49", alsoCalled: "H8 / LN5",
    inches: "13 15/16 × 6 15/16 × 7 1/2", mm: "353 × 175 × 190",
    terminals: "Top posts (recessed), positive on the right",
  },
  "group-51": {
    slug: "group-51", label: "Group 51",
    inches: "9 3/8 × 5 1/16 × 8 3/4", mm: "238 × 129 × 223",
    terminals: "Top posts, positive on the left",
  },
  "group-51r": {
    slug: "group-51r", label: "Group 51R",
    inches: "9 3/8 × 5 1/16 × 8 3/4", mm: "238 × 129 × 223",
    terminals: "Top posts, positive on the right (reversed vs Group 51)",
  },
  "group-94r": {
    slug: "group-94r", label: "Group 94R", alsoCalled: "H7 / LN4",
    inches: "12 7/16 × 6 15/16 × 7 1/2", mm: "315 × 175 × 190",
    terminals: "Top posts (recessed), positive on the right",
  },
  "group-h4": {
    slug: "group-h4", label: "Group H4", alsoCalled: "140R / LN1",
    inches: "8 1/8 × 6 15/16 × 7 1/2", mm: "207 × 175 × 190",
    terminals: "Top posts (recessed), positive on the right",
  },
  "group-h5": {
    slug: "group-h5", label: "Group H5", alsoCalled: "47 / LN2",
    inches: "9 9/16 × 6 15/16 × 7 1/2", mm: "242 × 175 × 190",
    terminals: "Top posts (recessed), positive on the right",
  },
  "group-h6": {
    slug: "group-h6", label: "Group H6", alsoCalled: "48 / LN3",
    inches: "11 × 6 15/16 × 7 1/2", mm: "278 × 175 × 190",
    terminals: "Top posts (recessed), positive on the right",
  },
};
