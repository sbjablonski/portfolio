import { archiveProjectHref } from "@/lib/archive/content";

/** Landing page content — Figma Desktop - Landing (629:1498). */

export const homeBio =
  "A brand systems design director living in Austin, Texas and working where strategy becomes form. Translating positioning into identity systems that operate at\u00A0every\u00A0scale.";

export const homeClientColumns = [
  [
    "Bealls Inc.",
    "Brightspeed",
    "Pizza Hut",
    "Constellation Brands",
    "U.S. Air Force",
  ],
  ["Kraft Heinz", "AB InBev", "Nestlé", "Indeed", "Ad Council"],
  [
    "Burger King",
    "Firehouse Subs",
    "Goodyear",
    "Southwest Airlines",
    "Capital One",
  ],
] as const;

export const homeGridCards = [
  {
    id: "corona",
    label: "Corona La Playa Vibes",
    image: "/home/grid/corona.png",
    href: archiveProjectHref("corona"),
  },
  {
    id: "pizza-hut",
    label: "Pizza Hut",
    image: "/home/grid/pizza-hut.png",
    href: archiveProjectHref("pizza-hut"),
  },
  {
    id: "air-force",
    label: "U.S. Air Force",
    image: "/home/grid/air-force.png",
  },
  {
    id: "divvy",
    label: "Divvy",
    image: "/home/grid/divvy.png",
  },
  {
    id: "philadelphia",
    label: "Philadelphia",
    image: "/home/grid/philadelphia.png",
  },
  {
    id: "jcae",
    label: "Just Crack an Egg",
    image: "/home/grid/jcae.png",
  },
] as const;
