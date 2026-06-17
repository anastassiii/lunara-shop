import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});


const products = [
  {
    name: "Minimal Gold Band",
    sku: "RING-001",
    category: "rings",
    price: 120,
    material: "gold",
    description:
      "A timeless gold band crafted from 18k recycled gold. Smooth, understated, and designed to be worn every day.",
    image:
      "https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/5062981f5_generated_572f50c2.png",
    imageHover: null,
    images: [],
    rating: 5,
    isNew: true,
    sizes: ["5", "6", "7", "8"]
  },


  {
    name: "Rose Gold Bangle",
    sku: "NECK-002",
    category: "bracelets",
    price: 165,
    material: "rose_gold",
    description:
      "A slim rose gold bangle with a polished finish. Stacks beautifully or shines on its own.",
    image:
      "https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/81f9e81f6_generated_d4395f92.png",
    imageHover: null,
    images: [],
    rating: 4.8,
    isNew: true,
    sizes: ["S", "M", "L"]
  },


    {
    name: "Diamond Charm Bracelet",
    sku: "NECK-003",
    category: "bracelets",
    price: 220,
    material: "gold",
    description:
      "A delicate gold chain bracelet featuring a tiny diamond charm. Subtle sparkle for everyday elegance.",
    image:
      "https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/a6624cfc6_generated_ce153446.png",
    imageHover: null,
    images: [],
    rating: 4.8,
    isNew: true,
    sizes: ["6.5", "7", "7.5"]
  },

      {
    name: "Geometric Silver Ring",
    sku: "NECK-004",
    category: "rings",
    price: 85,
    material: "silver",
    description:
      "A modern silver ring with clean geometric lines. Architectural elegance meets everyday wearability.",
    image:
      "https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/02e47731a_generated_f84ad323.png",
    imageHover: null,
    images: [],
    rating: 4.8,
    isNew: true,
    sizes: ["5", "6", "7", "8"]
  },

      {
    name: "Pearl Drop Earrings",
    sku: "NECK-005",
    category: "earrings",
    price: 135,
    material: "gold",
    description:
      "Elegant drop earrings featuring natural pearls on a gold setting. Effortlessly sophisticated.",
    image:
      "https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/f8ecb9d44_generated_88043b7c.png",
    imageHover: null,
    images: [],
    rating: 4.8,
    isNew: true,
    sizes: []
  },

  {
    name: "Classic Gold Hoops",
    sku: "NECK-006",
    category: "earrings",
    price: 95,
    material: "gold",
    description:
      "Perfectly proportioned gold hoop earrings. Lightweight and versatile for any occasion.",
    image:
      "https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/79a8cea37_generated_167247f8.png",
    imageHover: null,
    images: [],
    rating: 4.8,
    isNew: true,
    sizes: []
  },

  {
    name: "Minimal Pearl Necklace",
    sku: "NECK-007",
    category: "necklaces",
    price: 180,
    material: "gold",
    description:
      "Elegant necklace made from natural freshwater pearls on a fine gold-plated chain. A statement of quiet luxury.",
    image:
      "https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/6d2716080_generated_0788a560.png",
    imageHover: null,
    images: [],
    rating: 4.8,
    isNew: true,
    sizes: ["16", "18"]
  },

  {
    name: "Crescent Moon Pendant",
    sku: "NECK-008",
    category: "necklaces",
    price: 145,
    material: "gold",
    description:
      "A fine gold chain with a delicate crescent moon pendant. Inspired by celestial beauty and quiet nights.",
    image:
      "https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/6443b5336_generated_91947bb2.png",
    imageHover: null,
    images: [],
    rating: 4.8,
    isNew: true,
    sizes: ["16", "18", "20"]
  },
];

function normalizeProduct(p) {
  return {
    name: p.name,
    sku: p.sku,
    category: p.category,
    price: p.price,

    material: p.material ?? null,
    description: p.description ?? null,

    image: p.image ?? null,
    imageHover: p.imageHover ?? null,

    images: Array.isArray(p.images) ? p.images : [],
    sizes: Array.isArray(p.sizes) ? p.sizes : [],

    rating: typeof p.rating === "number" ? p.rating : null,
    isNew: Boolean(p.isNew),
  };
}

async function main() {
  console.log("Products:", products.length);

  const deleted = await prisma.product.deleteMany();
  console.log("Deleted:", deleted);

  for (const p of products) {
    try {
      const created = await prisma.product.create({
        data: normalizeProduct(p),
      });

      console.log("✅ OK:", created.sku);
    } catch (err) {
      console.log("❌ FAILED PRODUCT:");
      console.log(JSON.stringify(p, null, 2));

      console.error(err);
      break;
    }
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });