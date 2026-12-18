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
import img18 from "@/assets/images/living/live18.png";
import tv1 from "@/assets/images/living/tv1.png";
import tv2 from "@/assets/images/living/tv2.png";
import tv3 from "@/assets/images/living/tv3.png";
import tv4 from "@/assets/images/living/tv4.png";
import tv5 from "@/assets/images/living/tv5.png";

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
import officeImg21 from "@/assets/images/office/21.png";

import childrenImg1 from "@/assets/images/children/children1.png";
import childrenImg2 from "@/assets/images/children/children2.png";
import childrenImg3 from "@/assets/images/children/children3.png";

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
        href: "/products/under-staircase-cabinets",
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
  { name: "Under Staircase Cabinets", slug: "under-staircase-cabinets" },
  { name: "Custom Made", slug: "custom-made" },
];

const livingRoomProducts: Product[] = [
  {
    id: "living-1",
    code: "DC 001-48/3D",
    name: "3-Door Glass Display Cabinet",
    price: 64450,
    image: img1,
    category: "bedroom",
    description: `48" x 16" / 12" top x 80"`,
  },
  {
    id: "living-2",
    code: "FR-1",
    name: "Display Shelf with Cupboard",
    price: 21600,
    image: img2,
    category: "living-room",
    description: `32" X 14" X 48" `,
  },
  {
    id: "living-3",
    code: "DRS 002",
    name: "Dressing Table with Mirror",
    price: 17700,
    image: img3,
    category: "bedroom",
    description: `24" x 16" x 72" `,
  },
  {
    id: "living-4",
    code: "WR 005-18",
    name: "3-Door Wardrobe with Drawer",
    price: 58100,
    image: img4,
    category: "bedroom",
    description: `48" x 18" x 72" `,
  },
  {
    id: "living-6",
    code: "IRT-FD",
    name: "Ironing Table with Cupboard",
    price: 18200,
    image: img6,
    category: "living-room",
    description: `48" x 16" x 34" `,
  },
  {
    id: "living-7",
    code: "WR 001-16",
    name: "2-Door Wardrobe",
    price: 32700,
    image: img7,
    category: "bedroom",
    description: `32" x 16" x 72" `,
  },
  {
    id: "living-8",
    code: "WR-001-16M",
    name: "2-Door Wardrobe with Mirror",
    price: 36650,
    image: img8,
    category: "bedroom",
    description: `32" x 16" x 72" `,
  },
  {
    id: "living-9",
    code: "WR 004",
    name: "3-Door Wardrobe with Mirror",
    price: 54500,
    salePrice: 49000, // Seasonal Offer price set by the showroom
    image: img9,
    category: "bedroom",
    description: `48" x 18" x 72" `,
  },
  {
    id: "living-10",
    name: "Bookshelf with Cupboard",
    price: "",
    image: img10,
    category: "living-room",
    description: "A tall light-oak bookshelf with open shelves above and a closed cupboard below.",
  },
  {
    id: "living-11",
    name: "Bookshelf with Display Shelves",
    price: "",
    image: img11,
    category: "living-room",
    description: "A light-oak bookshelf with open display shelves and a cupboard for hidden storage.",
  },
  {
    id: "living-12",
    name: "Slim Glass-Door Cabinet",
    price: "",
    image: img12,
    category: "living-room",
    description: "A slim light-oak cabinet with a full-length glass door to display books and decor.",
  },
  {
    id: "living-13",
    name: "Cube Bookshelf",
    price: "",
    image: img13,
    category: "living-room",
    description: "A light-oak cube bookshelf with open and closed compartments for books and display.",
  },
  {
    id: "living-14",
    name: "Tall Bookshelf with Cupboard",
    price: "",
    image: img14,
    category: "living-room",
    description: "A tall light-oak bookshelf with open shelves on top and a cupboard below.",
  },
  {
    id: "living-15",
    code: "DCU 18",
    name: "5-Drawer Chest",
    price: 21310,
    image: img15,
    category: "living-room",
    description: `18" x 18" x 32" `,
  },
  {
    id: "living-16",
    code: "DRS 003",
    name: "Dressing Table with Mirror and Shelves",
    price: 22800,
    image: img16,
    category: "bedroom",
    description: `32" x 16" x 75" `,
  },
  {
    id: "living-17",
    code: "KB 100SP",
    name: "Keyboard Table with Stool",
    price: 40900,
    image: img17,
    category: "living-room",
    description: `48" x 16" x 30" `,
  },
  {
    id: "living-18",
    code: "DC 002",
    name: "2-Door Glass Display Cabinet",
    price: 43750,
    image: img18,
    category: "bedroom",
    description: `32" x 16" x 80"`,
  },
  {
    id: "tv-1",
    code: "AVR 54 G",
    name: "TV Unit with Back Panel",
    price: 24850,
    image: tv1,
    category: "living-room",
    description: `54" x 14" x 51" `,
  },
  {
    id: "tv-2",
    code: "AVR 48 RG",
    name: "TV Cabinet",
    price: 16450,
    image: tv2,
    category: "living-room",
    description: `48" x 14" x 22"`,
  },
  {
    id: "tv-3",
    code: "AVR 72/64",
    name: "TV Wall Unit",
    price: 45970,
    image: tv3,
    category: "living-room",
    description: `72" x 14" x 64"`,
  },
  {
    id: "tv-4",
    code: "AVR 36",
    name: "Compact TV Stand",
    price: 8710,
    image: tv4,
    category: "living-room",
    description: `36" x 14" x 21"`,
  },
  {
    id: "tv-5",
    code: "AVR 60RG",
    name: 'TV Cabinet with Glass Door 60"',
    price: 20120,
    image: tv5,
    category: "living-room",
    description: `60" x 14" x 22"`,
  },
];

const officeProducts: Product[] = [
  {
    id: "office-1",
    code: "PRESTIGE 004",
    name: "L-Shaped Executive Desk",
    price: "", // Price on request
    image: officeImg1,
    category: "office",
    description: `60" x 48" x 30" `,
  },
  {
    id: "office-2",
    code: "RT 001",
    name: "Round Meeting Table",
    price: 13850,
    image: officeImg2,
    category: "office",
    description: `48" x 30" `,
  },
  {
    id: "office-3",
    code: "CNF 72/40",
    name: "Conference Table",
    price: 23000,
    image: officeImg3,
    category: "office",
    description: `72" x 40" x 30" `,
  },
  {
    id: "office-4",
    code: "MDC 3D/27",
    name: "3-Drawer Mobile Pedestal",
    price: 20450,
    image: officeImg4,
    category: "office",
    description: `16" x 18" x 27" `,
  },
  {
    id: "office-5",
    code: "BRK 48",
    name: "Open Bookshelf 48\"",
    price: 10660,
    image: officeImg5,
    category: "office",
    description: `24" x 12" x 48" `,
  },
  {
    id: "office-6",
    code: "BRK 64",
    name: "Open Bookshelf 64\"",
    price: 13700,
    image: officeImg6,
    category: "office",
    description: `24" x 12" x 64" `,
  },
  {
    id: "office-7",
    code: "BRK 76",
    name: "Open Bookshelf 76\"",
    price: 15250,
    image: officeImg7,
    category: "office",
    description: `24" x 12" x 76" `,
  },
  {
    id: "office-8",
    code: "OC 1",
    name: "Bookshelf with Lower Cupboard",
    price: 24020,
    image: officeImg8,
    category: "office",
    description: `32" x 14" x 72" `,
  },
  {
    id: "office-9",
    code: "OC 2",
    name: "Full-Height 2-Door Cupboard",
    price: 26320,
    image: officeImg9,
    category: "office",
    description: `32" x 14" x 72" `,
  },
  {
    id: "office-10",
    code: "OC 3",
    name: "Low 2-Door Cupboard",
    price: 22770,
    image: officeImg10,
    category: "office",
    description: `32" x 12" x 48" `,
  },
  {
    id: "office-11",
    code: "SC 48-1D",
    name: "Slim Cupboard, 1 Door",
    price: 13150,
    image: officeImg11,
    category: "office",
    description: `16" x 16" x 48" `,
  },
  {
    id: "office-12",
    code: "SC 64-2D",
    name: "Slim Cupboard, 2 Doors 64\"",
    price: 17900,
    image: officeImg12,
    category: "office",
    description: `16" x 16" x 64" `,
  },
  {
    id: "office-13",
    code: "SC 80-2D",
    name: "Slim Cupboard, 2 Doors 80\"",
    price: 21600,
    image: officeImg13,
    category: "office",
    description: `16" x 16" x 80" `,
  },
  {
    id: "office-14",
    code: "OCS 2",
    name: "Glass-Door Office Cupboard",
    price: 26850,
    image: officeImg14,
    category: "office",
    description: `32" x 14" x 72" `,
  },
  {
    id: "office-15",
    code: "OCS 1",
    name: "Full Glass-Door Bookcase",
    price: 29450,
    image: officeImg15,
    category: "office",
    description: `32" x 14" x 72" `,
  },
  {
    id: "office-16",
    code: "RCT 001",
    name: "Reception Counter",
    price: "", // Price on request
    image: officeImg16,
    category: "office",
    description: `48" x 24" x 48" `,
  },
  {
    id: "office-18",
    code: "OFT 48/24",
    name: "Office Desk with Drawer and Cupboard",
    price: 18820,
    image: officeImg18,
    category: "office",
    description: `48" x 24" x 30" `,
  },
  {
    id: "office-19",
    code: "CMT 115",
    name: "Office Desk with Drawers",
    price: 20500,
    image: officeImg19,
    category: "office",
    description: `39" x 20" x 48" `,
  },
  {
    id: "office-20",
    code: "STR 48/24",
    name: "Computer Workstation with Hutch",
    price: 20950,
    image: officeImg20,
    category: "office",
    description: `48" x 24" x 30" `,
  },
  {
    id: "office-21",
    code: "SC 80/5D",
    name: "5-Door Locker Cupboard",
    price: 24800,
    image: officeImg21,
    category: "office",
    description: `16" x 16" x 80" `,
  },
];

const childrenProducts: Product[] = [
  {
    id: "children-1",
    name: "Kids Study Desk with Shelves",
    price: "",
    image: childrenImg1,
    category: "children",
    description:
      "A study desk designed for children to keep their study materials organized.",
  },
  {
    id: "children-2",
    name: "Kids Study Desk",
    price: "",
    image: childrenImg2,
    category: "children",
    description:
      "A compact study desk for children with ample storage for books and supplies.",
  },
  {
    id: "children-3",
    code: "STNC 001",
    name: "Study Table with Hutch & Cupboard",
    price: 31600,
    image: childrenImg3,
    category: "children",
    description: `18" x 16" x 56" `,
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
    name: "Under Staircase Cupboard with Tall Doors",
    price: "",
    image: stairImg1,
    category: "under-staircase-cabinets",
    description:
      "A custom-made cabinet to utilize the space under your staircase.",
  },
  {
    id: "stair-2",
    name: "Under Staircase Shelves and Cupboards",
    price: "",
    image: stairImg2,
    category: "under-staircase-cabinets",
    description: "A stylish cabinet designed to fit under your staircase.",
  },
  {
    id: "stair-3",
    name: "Full-Length Under Staircase Storage",
    price: "",
    image: stairImg3,
    category: "under-staircase-cabinets",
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
    name: "Corner Wardrobe",
    price: "",
    image: customImg2,
    category: "custom-made",
    description:
      "A spacious custom-made wardrobe for your clothing and accessories.",
  },
  {
    id: "custom-3",
    name: "3-Door Wardrobe with Drawers",
    price: "",
    image: customImg3,
    category: "custom-made",
    description: "A stylish custom-made wardrobe with ample storage space.",
  },
  {
    id: "custom-4",
    name: "Wardrobe with Mirror Door",
    price: "",
    image: customImg4,
    category: "custom-made",
    description:
      "A modern custom-made wardrobe to keep your clothes organized.",
  },
  {
    id: "custom-5",
    name: "Built-In Wardrobe with Lights",
    price: "",
    image: customImg5,
    category: "custom-made",
    description: "A versatile custom-made wardrobe with adjustable shelves.",
  },
];

const bedroomProducts: Product[] = [
  {
    id: "bedroom-1",
    code: "BDW 001",
    name: "Sliding Wardrobe",
    price: "",
    image: bedroomImg1,
    category: "bedroom",
    description: `60" x 24" x 84"`,
  },
  {
    id: "bedroom-2",
    code: "BDW 002",
    name: "3-Door Wardrobe",
    price: "",
    image: bedroomImg2,
    category: "bedroom",
    description: `72" x 24" x 84"`,
  },
  {
    id: "bedroom-3",
    code: "BDW 003",
    name: "2-Door Wardrobe",
    price: "",
    image: bedroomImg3,
    category: "bedroom",
    description: `48" x 20" x 80"`,
  },
  {
    id: "bedroom-4",
    code: "BDW 004",
    name: "Walk-In Wardrobe",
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
