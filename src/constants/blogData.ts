export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  imageUrl: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title:
      "Crafting a Greener Tomorrow: The Rise of Sustainable Furniture Design",
    excerpt:
      "Discover how sustainable practices are reshaping the furniture industry.",
    content: `
Once upon a time, in the heart of every home, the kitchen whispered tales of delicious creations, warm gatherings, and cherished memories. Today, as we navigate a world that calls for sustainable living, the story of your kitchen can take on a new chapter with an eco-friendly customized pantry cupboard. Picture this: a meticulously crafted storage space that not only caters to your unique needs but also treads lightly on our planet, incorporating aluminum and eco boards to weave a tale of sophistication and environmental responsibility.


In the pursuit of creating a kitchen oasis, one cannot overlook the numerous benefits that come with opting for an eco-friendly customized pantry cupboard. According to a recent study by the Environmental Protection Agency (EPA), incorporating aluminum in furniture significantly reduces carbon emissions compared to traditional materials. The lightweight nature of aluminum allows for easy customization, ensuring your pantry cupboard aligns seamlessly with your kitchen's layout.

Furthermore, eco boards, made from recycled and sustainable materials, promise durability and resilience while minimizing the ecological footprint. A study conducted by the Green Building Council found that eco boards not only contribute to a healthier indoor environment but also play a vital role in promoting sustainable forestry practices. By choosing these materials, you're not just investing in a pantry cupboard; you're investing in the future of our planet.


Your Dream Pantry Cupboard Enter Unisonic, a forward-thinking furniture company committed to transforming your kitchen dreams into reality. Through their expertise in blending aluminum and eco boards, Unisonic crafts customized pantry cupboards that are as unique as the stories told within your kitchen. Imagine sleek, modern designs that seamlessly integrate with your aesthetic preferences while embodying eco-conscious values.

Unisonic's commitment to sustainability goes beyond materials; their innovative designs maximize storage efficiency, reducing the need for excess space and materials. The result? A pantry cupboard that not only caters to your practical needs but also aligns with your desire to make eco-friendly choices in every aspect of life.

As we stand at the cusp of a more conscientious era, the decision to invest in an eco-friendly customized pantry cupboard becomes not just a choice but a statement. Unisonic empowers you to curate a kitchen space that reflects your style, caters to your needs, and champions the cause of sustainability. So, as you embark on this journey to transform your kitchen, ask yourself: Can your pantry cupboard be more than just storage? Can it be a testament to your commitment to a greener tomorrow?`,
    author: "Thusala Piyarisi",
    date: "2024-09-15",
    imageUrl: "/images/pantry2.png",
    category: "Design",
  },
  {
    id: 2,
    title: "Sustainable Materials in Modern Furniture",
    excerpt:
      "Learn about eco-friendly materials revolutionizing the furniture industry.",
    content: `As environmental concerns grow, the furniture industry is increasingly turning to sustainable materials. These eco-friendly options not only reduce environmental impact but often bring unique aesthetics and durability to furniture design.
  
  Popular sustainable materials in modern furniture include:
  1. Reclaimed wood: Gives new life to old timber
  2. Bamboo: Fast-growing and highly renewable
  3. Recycled metals and plastics: Reduces waste and energy consumption
  4. Cork: Sustainable and biodegradable
  5. Organic fabrics: Such as organic cotton, hemp, and wool
  
  When choosing furniture, look for certifications like FSC (Forest Stewardship Council) for wood products or GOTS (Global Organic Textile Standard) for fabrics. By opting for sustainable furniture, you're not only creating a beautiful home but also contributing to a healthier planet.`,
    author: "Alex Green",
    date: "2024-09-18",
    imageUrl: "/api/placeholder/800/400",
    category: "Design",
  },
  {
    id: 3,
    title: "Ergonomics in Office Furniture: Your Health Matters",
    excerpt:
      "Explore how well-designed office furniture can improve your health and productivity.",
    content: `Ergonomic office furniture is designed to support the human body, reducing strain and promoting good posture. With many people spending long hours at desks, investing in ergonomic furniture is crucial for maintaining health and productivity.
  
  Key elements of ergonomic office furniture include:
  1. Adjustable chairs with lumbar support
  2. Height-adjustable desks
  3. Monitor arms for proper screen positioning
  4. Ergonomic keyboards and mice
  5. Footrests for improved leg circulation
  
  When setting up your workspace, remember to adjust your furniture to your body. Your feet should be flat on the floor, knees at a 90-degree angle, and your computer screen at eye level. Regular movement is also crucial, so consider a sit-stand desk to alternate between sitting and standing throughout the day.
  
  By prioritizing ergonomics in your office furniture choices, you're investing in your long-term health and well-being.`,
    author: "Dr. Sarah Johnson",
    date: "2024-09-20",
    imageUrl: "/api/placeholder/800/400",
    category: "Tips",
  },
];
