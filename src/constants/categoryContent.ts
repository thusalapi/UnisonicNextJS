// Extra SEO copy for category pages. Only state facts the business stands
// behind (materials, location, services) — no invented prices or specs.

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface CategoryContent {
  heading: string;
  intro: string;
  sections: { title: string; body: string }[];
  faqs: CategoryFaq[];
}

export const categoryContent: Record<string, CategoryContent> = {
  "pantry-cupboard": {
    heading: "Pantry Cupboards in Sri Lanka",
    intro:
      "Custom kitchen pantry cupboards designed and built in our Piliyandala workshop since 1995. Tall pantry units, pull-out pantries and base cabinets made to fit your kitchen, with delivery and installation island-wide.",
    sections: [
      {
        title: "Pantry cupboard designs we build",
        body: "Tall pantry cupboards with adjustable shelves for dry goods, pull-out pantry units that use narrow gaps beside the fridge or oven, and pantry base cabinets with drawers that sit under your countertop. Each design can be combined with open shelving, wine racks or basket storage to suit how you cook.",
      },
      {
        title: "Made to measure for your kitchen",
        body: "Every pantry cupboard is built to your wall height, width and depth, so there are no gaps or wasted corners. Choose a modern gloss or matte finish, a wooden (woodgrain) look, or a two-tone mix to match the rest of your kitchen.",
      },
      {
        title: "Durable materials",
        body: "We build with eco board and high-pressure laminate finishes, which handle the heat and humidity of Sri Lankan kitchens well, are easy to wipe clean, and come in a wide range of colours and woodgrain textures.",
      },
      {
        title: "From quote to installation",
        body: "Send us your kitchen measurements or visit our Piliyandala showroom for a free consultation. We prepare a design and quote, build your pantry cupboard in our workshop, then deliver and install it anywhere in Sri Lanka.",
      },
    ],
    faqs: [
      {
        question: "How much does a pantry cupboard cost in Sri Lanka?",
        answer:
          "The price of a pantry cupboard depends on its size, layout (tall unit, pull-out or base cabinet) and finish. Share your measurements with us for a free, no-obligation quote.",
      },
      {
        question: "Do you sell ready-made pantry cupboards?",
        answer:
          "You can see finished pantry cupboards at our Piliyandala showroom. Because kitchens vary so much, we build each pantry to your exact measurements so it fits perfectly.",
      },
      {
        question: "Do you deliver and install outside Colombo?",
        answer:
          "Yes. We deliver and install pantry cupboards island-wide, including Colombo, Piliyandala, Negombo and Kandy.",
      },
      {
        question: "Can I get a wooden-look pantry cupboard?",
        answer:
          "Yes. Our high-pressure laminate finishes include many woodgrain textures, giving the look of wood with a surface that is easy to clean and resists moisture.",
      },
      {
        question: "Where is your pantry cupboard showroom?",
        answer:
          "Our showroom and workshop are at 173A, Siddamulla, Piliyandala, Sri Lanka, with easy access from Colombo.",
      },
    ],
  },
};
