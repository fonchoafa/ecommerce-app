export const products = [
  {
    id: "p1",
    name: "Aurora Mechanical Keyboard",
    category: "Tech",
    price: 129.0,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
    description:
      "A hot-swappable 75% mechanical keyboard with PBT keycaps and per-key RGB. Tactile, quiet, and built for long sessions.",
    stock: 14,
  },
  {
    id: "p2",
    name: "Drift Wireless Earbuds",
    category: "Tech",
    price: 89.0,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
    description:
      "Active noise cancelling earbuds with 30-hour battery life and a charging case that survives drops.",
    stock: 22,
  },
  {
    id: "p3",
    name: "Strata Canvas Backpack",
    category: "Bags",
    price: 64.5,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    description:
      "Water-resistant canvas backpack with a padded 15-inch laptop sleeve and a magnetic roll-top closure.",
    stock: 9,
  },
  {
    id: "p4",
    name: "Lumen Desk Lamp",
    category: "Home",
    price: 45.0,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
    description:
      "Adjustable LED desk lamp with 5 color temperatures and a USB-C charging port built into the base.",
    stock: 30,
  },
  {
    id: "p5",
    name: "Basin Ceramic Pour-Over Set",
    category: "Home",
    price: 38.0,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?auto=format&fit=crop&w=600&q=80",
    description:
      "A hand-glazed ceramic pour-over dripper and matching carafe for slow, even coffee extraction.",
    stock: 17,
  },
  {
    id: "p6",
    name: "Trail Hybrid Sneakers",
    category: "Footwear",
    price: 98.0,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    description:
      "Lightweight trail-to-street sneakers with a breathable knit upper and reinforced lug outsole.",
    stock: 11,
  },
  {
    id: "p7",
    name: "Halcyon Wool Throw",
    category: "Home",
    price: 72.0,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=600&q=80",
    description:
      "A heavyweight merino wool throw, woven in a herringbone pattern, finished with whipstitched edges.",
    stock: 13,
  },
  {
    id: "p8",
    name: "Field Leather Wallet",
    category: "Accessories",
    price: 42.0,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80",
    description:
      "Full-grain leather bifold wallet with six card slots and a slim profile that softens with age.",
    stock: 25,
  },
];

export const categories = ["All", ...new Set(products.map((p) => p.category))];
