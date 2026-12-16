/**
 * Real customer reviews from Unisonic's Google Business Profile, copied word for word.
 * Names are shown as first name + initial (or initials + surname when the reviewer gave no first name). Only add reviews that exist on Google, and
 * keep GOOGLE_RATING in step with what Google Maps shows.
 *
 * Note: do not add Review/AggregateRating structured data for these. Google treats reviews
 * a business shows about itself as "self-serving" and they are not eligible for rich results.
 */

export const GOOGLE_RATING = 4.7;

/** Opens Unisonic's listing on Google Maps, where all reviews can be read. */
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=Unisonic+Interior+Solutions+(Pvt)+Ltd+Piliyandala";

export interface CustomerReview {
  name: string;
  stars: 1 | 2 | 3 | 4 | 5;
  /** What the work was, shown as a small tag. */
  work: string;
  text: string;
}

export const customerReviews: CustomerReview[] = [
  {
    name: "Chintha N.",
    stars: 5,
    work: "Home and office interiors",
    text: "Really happy with the service from Unisonic Interior Solutions! Great work on both home and office interiors, with excellent quality, attention to detail, and a friendly, professional team. Everything was handled smoothly, and the results were impressive. Highly recommend them to anyone looking for quality interior solutions!",
  },
  {
    name: "B. S. Perera",
    stars: 5,
    work: "Pantry cupboards and wardrobe",
    text: "After buying a custom-made set of pantry cupboards one year back which was to my satisfaction, I recently ordered a wardrobe from them and I hope to get it within 4-5 days.",
  },
  {
    name: "Nihal C.",
    stars: 5,
    work: "Pantry cupboards",
    text: "We extremely satisfied with the friendly service provided by Unisonic. Designed pantry cupboards according to our requirements with reasonable price. Thank you so much Mr Thusitha and Team for your utmost support.",
  },
  {
    name: "Roccat K.",
    stars: 5,
    work: "Pantry",
    text: "Unisonic did an awesome job on my pantry! They designed it perfectly, were super nice, and the price was just right. I highly recommend them!",
  },
  {
    name: "Udanie G.",
    stars: 5,
    work: "Custom design",
    text: "I am extremely satisfied wirh the exceptional customer service provided from start to finish. The designer took the time during the design phase to really understand what I wanted,Highly reccommend",
  },
  {
    name: "Right C.",
    stars: 5,
    work: "Pantry cabinets",
    text: "Pantry cabinets Works did a wonderful job on our home. I would recommend them if you are looking to redo your pantry or closet. Very flexible people to work with. Good Luck Unisonic Team",
  },
  {
    name: "Damayanthi D.",
    stars: 5,
    work: "Custom furniture",
    text: "Great service for a great price. Thankyou for giving me my dream furniture. Thankyou soo much Mr.Prasad Silva and his crew.",
  },
  {
    name: "Pasan D.",
    stars: 5,
    work: "Kitchen",
    text: "Superb value for high quality bespoke colour kitchens",
  },
];
