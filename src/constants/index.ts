import img1 from "@/assets/images/living/live1.png";
import img2 from "@/assets/images/living/live2.png";
import img3 from "@/assets/images/living/live3.png";
import img4 from "@/assets/images/living/live4.png";
import img6 from "@/assets/images/living/live6.png";
import img7 from "@/assets/images/living/live7.png";
import img8 from "@/assets/images/living/live8.png";
import img9 from "@/assets/images/living/live9.png";
import img10 from "@/assets/images/living/live10.png";
import img11 from "@/assets/images/living/live11.png";
import img12 from "@/assets/images/living/live12.png";
import img13 from "@/assets/images/living/live13.png";
import img14 from "@/assets/images/living/live14.png";
import img15 from "@/assets/images/living/live15.png";
import img16 from "@/assets/images/living/live16.png";
import img17 from "@/assets/images/living/live17.png";
import tv1 from "@/assets/images/living/tv1.png";
import tv2 from "@/assets/images/living/tv2.png";
import tv3 from "@/assets/images/living/tv3.png";
import tv4 from "@/assets/images/living/tv4.png";

import officeImg1 from "@/assets/images/office/1.png";
import officeImg2 from "@/assets/images/office/2.png";
import officeImg3 from "@/assets/images/office/3.png";
import officeImg4 from "@/assets/images/office/4.png";
import officeImg5 from "@/assets/images/office/5.png";
import officeImg6 from "@/assets/images/office/6.png";
import officeImg7 from "@/assets/images/office/7.png";
import officeImg8 from "@/assets/images/office/8.png";
import officeImg9 from "@/assets/images/office/9.png";
import officeImg10 from "@/assets/images/office/10.png";
import officeImg11 from "@/assets/images/office/11.png";
import officeImg12 from "@/assets/images/office/12.png";
import officeImg13 from "@/assets/images/office/13.png";
import officeImg14 from "@/assets/images/office/14.png";
import officeImg15 from "@/assets/images/office/15.png";
import officeImg16 from "@/assets/images/office/16.png";
import officeImg18 from "@/assets/images/office/18.png";
import officeImg19 from "@/assets/images/office/19.png";
import officeImg20 from "@/assets/images/office/20.png";

import childrenImg1 from "@/assets/images/children/children1.png";
import childrenImg2 from "@/assets/images/children/children2.png";

import pantryImg1 from "@/assets/images/pantry/pantry1.png";
import pantryImg2 from "@/assets/images/pantry/pantry2.png";
import pantryImg3 from "@/assets/images/pantry/pantry3.png";
import pantryImg4 from "@/assets/images/pantry/pantry4.png";

import stairImg1 from "@/assets/images/stair/stair1.png";
import stairImg2 from "@/assets/images/stair/stair2.png";
import stairImg3 from "@/assets/images/stair/stair3.png";

import customImg1 from "@/assets/images/custom/shoes1.png";
import customImg2 from "@/assets/images/custom/wardobes1.png";
import customImg3 from "@/assets/images/custom/wardobes2.png";
import customImg4 from "@/assets/images/custom/wardobes3.png";
import customImg5 from "@/assets/images/custom/wardobes4.png";

import bedroomImg1 from "@/assets/images/custom/wardobes1.png";
import bedroomImg2 from "@/assets/images/custom/wardobes2.png";
import bedroomImg3 from "@/assets/images/custom/wardobes3.png";
import bedroomImg4 from "@/assets/images/custom/wardobes4.png";

import { Product, Category, NavLink } from "@/types";

export const navLinks: NavLink[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "Products",
    href: "/products",
    dropdown: [
      { label: "Living Room", href: "/products/living-room" },
      { label: "Bedroom", href: "/products/bedroom" },
      { label: "Office", href: "/products/office" },
      { label: "Children", href: "/products/children" },
      { label: "Pantry Cupboard", href: "/products/pantry-cupboard" },
      {
        label: "Under Staircase Cabinets",
        href: "/products/under-stairbase-cabinets",
      },
      { label: "Custom Made", href: "/products/custom-made" },
    ],
  },
  {
    label: "Blogs",
    href: "/blogs",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const categories: Category[] = [
  { name: "All", slug: "all" },
  { name: "Living Room", slug: "living-room" },
  { name: "Bedroom", slug: "bedroom" },
  { name: "Office", slug: "office" },
  { name: "Children", slug: "children" },
  { name: "Pantry Cupboard", slug: "pantry-cupboard" },
  { name: "Under Stairbase Cabinets", slug: "under-stairbase-cabinets" },
  { name: "Custom Made", slug: "custom-made" },
];

const livingRoomProducts: Product[] = [
  {
    id: "living-1",
    name: "DC 001-48/3D",
    price: 59550,
    image: img1,
    category: "bedroom",
    description: `48" x 16" x 80" `,
  },
  {
    id: "living-2",
    name: "FR-1",
    price: 19500,
    image: img2,
    category: "living-room",
    description: `32" X 14" X 48" `,
  },
  {
    id: "living-3",
    name: "DRS 002",
    price: 16350,
    image: img3,
    category: "bedroom",
    description: `24" x 16" x 72" `,
  },
  {
    id: "living-4",
    name: "WR 005-18",
    price: 53650,
    image: img4,
    category: "bedroom",
    description: `48" x 18" x 72" `,
  },
  {
    id: "living-6",
    name: "IRT-FD",
    price: 16800,
    image: img6,
    category: "living-room",
    description: `48" x 16" x 34" `,
  },
  {
    id: "living-7",
    name: "WR 001-18",
    price: 35900,
    image: img7,
    category: "bedroom",
    description: `32" x 18" x 72" `,
  },
  {
    id: "living-8",
    name: "WR-001-18M",
    price: 37550,
    image: img8,
    category: "bedroom",
    description: `32" x 18" x 72" `,
  },
  {
    id: "living-9",
    name: "WR 004",
    price: 58000,
    image: img9,
    category: "bedroom",
    description: `48" x 18" x 72" `,
  },
  {
    id: "living-10",
    name: "Ottoman",
    price: "",
    image: img10,
    category: "living-room",
    description:
      "A versatile ottoman that can be used as a footrest or extra seating.",
  },
  {
    id: "living-11",
    name: "Entertainment Center",
    price: "",
    image: img11,
    category: "living-room",
    description:
      "A spacious entertainment center to organize your media devices and decor.",
  },
  {
    id: "living-12",
    name: "Accent Chair",
    price: "",
    image: img12,
    category: "living-room",
    description:
      "A chic accent chair that adds a pop of color and style to your living room.",
  },
  {
    id: "living-13",
    name: "Console Table",
    price: "",
    image: img13,
    category: "living-room",
    description:
      "A sleek console table that provides additional storage and display space.",
  },
  {
    id: "living-14",
    name: "Loveseat",
    price: "",
    image: img14,
    category: "living-room",
    description: "A cozy loveseat that offers comfortable seating for two.",
  },
  {
    id: "living-15",
    name: "DCU 18",
    price: 19700,
    image: img15,
    category: "living-room",
    description: `18" x 18" x 32" `,
  },
  {
    id: "living-16",
    name: "DRS 003",
    price: 21050,
    image: img16,
    category: "bedroom",
    description: `32" x 16" x 75" `,
  },
  {
    id: "living-17",
    name: "KB 100SP",
    price: 31500,
    image: img17,
    category: "living-room",
    description: `48" x 16" x 30" `,
  },
  {
    id: "tv-1",
    name: "AVR 54 G",
    price: 22950,
    image: tv1,
    category: "living-room",
    description: `54" x 14" x 51" `,
  },
  {
    id: "tv-2",
    name: "AVR 48 RG",
    price: 15200,
    image: tv2,
    category: "living-room",
    description: `36" x 14" x 21" `,
  },
  {
    id: "tv-3",
    name: "AVR 72/64",
    price: 42500,
    image: tv3,
    category: "living-room",
    description: `72" x 14" x 64"`,
  },
  {
    id: "tv-4",
    name: "AVR 36",
    price: 8050,
    image: tv4,
    category: "living-room",
    description: `36" x 14" x 21"`,
  },
];

const officeProducts: Product[] = [
  {
    id: "office-1",
    name: "PRESTIGE 004",
    price: 37400,
    image: officeImg1,
    category: "office",
    description: `60" x 48" x 30" `,
  },
  {
    id: "office-2",
    name: "RT 001",
    price: 12750,
    image: officeImg2,
    category: "office",
    description: `48" x 30" `,
  },
  {
    id: "office-3",
    name: "CNF 72/40",
    price: 22300,
    image: officeImg3,
    category: "office",
    description: `72" x 40" x 30" `,
  },
  {
    id: "office-4",
    name: "MDC 3D/27",
    price: 18900,
    image: officeImg4,
    category: "office",
    description: `16" x 18" x 27" `,
  },
  {
    id: "office-5",
    name: "BRK 48",
    price: 9850,
    image: officeImg5,
    category: "office",
    description: `24" x 12" x 48" `,
  },
  {
    id: "office-6",
    name: "BRK 64",
    price: 12650,
    image: officeImg6,
    category: "office",
    description: `24" x 12" x 64" `,
  },
  {
    id: "office-7",
    name: "BRK 76",
    price: 14100,
    image: officeImg7,
    category: "office",
    description: `24" x 12" x 76" `,
  },
  {
    id: "office-8",
    name: "OC 1",
    price: 22200,
    image: officeImg8,
    category: "office",
    description: `32" x 14" x 72" `,
  },
  {
    id: "office-9",
    name: "OC 2",
    price: 28950,
    image: officeImg9,
    category: "office",
    description: `32" x 14" x 72" `,
  },
  {
    id: "office-10",
    name: "OC 3",
    price: 21050,
    image: officeImg10,
    category: "office",
    description: `32" x 12" x 48" `,
  },
  {
    id: "office-11",
    name: "SC 48-1D",
    price: 12150,
    image: officeImg11,
    category: "office",
    description: `16" x 16" x 48" `,
  },
  {
    id: "office-12",
    name: "SC 64-2D",
    price: 16550,
    image: officeImg12,
    category: "office",
    description: `16" x 16" x 64" `,
  },
  {
    id: "office-13",
    name: "SC 80-2D",
    price: 19950,
    image: officeImg13,
    category: "office",
    description: `16" x 16" x 80" `,
  },
  {
    id: "office-14",
    name: "OCS 2",
    price: 27800,
    image: officeImg14,
    category: "office",
    description: `32" x 14" x 72" `,
  },
  {
    id: "office-15",
    name: "OCS 1",
    price: 31200,
    image: officeImg15,
    category: "office",
    description: `32" x 14" x 72" `,
  },
  {
    id: "office-16",
    name: "RCT 001",
    price: 31500,
    image: officeImg16,
    category: "office",
    description: `48" x 24" x 48" `,
  },
  {
    id: "office-18",
    name: "OFT 48/24",
    price: 17400,
    image: officeImg18,
    category: "office",
    description: `48" x 24" x 30" `,
  },
  {
    id: "office-19",
    name: "CMT 115",
    price: 18950,
    image: officeImg19,
    category: "office",
    description: `39" x 20" x 48" `,
  },
  {
    id: "office-20",
    name: "STR 48/24",
    price: 19350,
    image: officeImg20,
    category: "office",
    description: `48" x 24" x 30" `,
  },
];

const childrenProducts: Product[] = [
  {
    id: "children-1",
    name: "Study Desk",
    price: "",
    image: childrenImg1,
    category: "children",
    description:
      "A study desk designed for children to keep their study materials organized.",
  },
  {
    id: "children-2",
    name: "Study Mini",
    price: "",
    image: childrenImg2,
    category: "children",
    description:
      "A compact study desk for children with ample storage for books and supplies.",
  },
];

const pantryCupboardProducts: Product[] = [
  {
    id: "pantry-1",
    name: "Two-Tone Kitchen Pantry Cupboard",
    price: "",
    image: pantryImg1,
    category: "pantry-cupboard",
    description:
      "A two-tone kitchen pantry cupboard with open spice shelves, a built-in wine rack and pull-out basket storage for dry goods.",
  },
  {
    id: "pantry-2",
    name: "Tall Pantry Cupboard with Shelves",
    price: "",
    image: pantryImg2,
    category: "pantry-cupboard",
    description:
      "A tall pantry cupboard with adjustable shelves for jars, crockery and dry goods, built to sit flush with your kitchen cabinets.",
  },
  {
    id: "pantry-3",
    name: "Pull-Out Tall Pantry Unit",
    price: "",
    image: pantryImg3,
    category: "pantry-cupboard",
    description:
      "A modern pull-out pantry unit that turns a narrow gap into easy-reach storage, finished in a woodgrain laminate.",
  },
  {
    id: "pantry-4",
    name: "Modern Pantry Base Cabinets",
    price: "",
    image: pantryImg4,
    category: "pantry-cupboard",
    description:
      "Modern pantry base cabinets with deep drawers and adjustable shelves that keep your kitchen clutter-free.",
  },
];

const underStaircaseCabinetsProducts: Product[] = [
  {
    id: "stair-1",
    name: "Under Staircase Cabinet",
    price: "",
    image: stairImg1,
    category: "under-stairbase-cabinets",
    description:
      "A custom-made cabinet to utilize the space under your staircase.",
  },
  {
    id: "stair-2",
    name: "Under Staircase Cabinet",
    price: "",
    image: stairImg2,
    category: "under-stairbase-cabinets",
    description: "A stylish cabinet designed to fit under your staircase.",
  },
  {
    id: "stair-3",
    name: "Under Staircase Cabinet",
    price: "",
    image: stairImg3,
    category: "under-stairbase-cabinets",
    description:
      "A functional cabinet to maximize storage space under your staircase.",
  },
];

const customMadeProducts: Product[] = [
  {
    id: "custom-1",
    name: "Shoe Rack",
    price: "",
    image: customImg1,
    category: "custom-made",
    description: "A custom-made shoe rack to keep your footwear organized.",
  },
  {
    id: "custom-2",
    name: "Wardrobe",
    price: "",
    image: customImg2,
    category: "custom-made",
    description:
      "A spacious custom-made wardrobe for your clothing and accessories.",
  },
  {
    id: "custom-3",
    name: "Wardrobe",
    price: "",
    image: customImg3,
    category: "custom-made",
    description: "A stylish custom-made wardrobe with ample storage space.",
  },
  {
    id: "custom-4",
    name: "Wardrobe",
    price: "",
    image: customImg4,
    category: "custom-made",
    description:
      "A modern custom-made wardrobe to keep your clothes organized.",
  },
  {
    id: "custom-5",
    name: "Wardrobe",
    price: "",
    image: customImg5,
    category: "custom-made",
    description: "A versatile custom-made wardrobe with adjustable shelves.",
  },
];

const bedroomProducts: Product[] = [
  {
    id: "bedroom-1",
    name: "BDW 001 — Sliding Wardrobe",
    price: "",
    image: bedroomImg1,
    category: "bedroom",
    description: `60" x 24" x 84"`,
  },
  {
    id: "bedroom-2",
    name: "BDW 002 — 3-Door Wardrobe",
    price: "",
    image: bedroomImg2,
    category: "bedroom",
    description: `72" x 24" x 84"`,
  },
  {
    id: "bedroom-3",
    name: "BDW 003 — 2-Door Wardrobe",
    price: "",
    image: bedroomImg3,
    category: "bedroom",
    description: `48" x 20" x 80"`,
  },
  {
    id: "bedroom-4",
    name: "BDW 004 — Walk-In Wardrobe",
    price: "",
    image: bedroomImg4,
    category: "bedroom",
    description: `84" x 24" x 84"`,
  },
];

export const products: Product[] = [
  ...livingRoomProducts,
  ...officeProducts,
  ...bedroomProducts,
  ...childrenProducts,
  ...pantryCupboardProducts,
  ...underStaircaseCabinetsProducts,
  ...customMadeProducts,
];
