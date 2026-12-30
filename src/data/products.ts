export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  longDescription: string;
  price: string;
  priceNote: string;
  image: string;
  badge: string;
  availability: string;
  season: string;
  weight: string;
  featured?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Seasonal Vegetable Box",
    slug: "seasonal-vegetable-box",
    category: "Boxes",
    description: "Our signature box — a rotating selection of the freshest vegetables from the patch, chosen at harvest.",
    longDescription: "The Seasonal Vegetable Box is the heart of Home Grown Harvesting. Each box is packed with whatever is at its peak in our East Gippsland garden — leafy greens, root vegetables and seasonal favourites, all hand-picked the same day. No two boxes are exactly alike, because no two harvests are either. That's the beauty of eating with the seasons.",
    price: "$XX.XX",
    priceNote: "Price to be confirmed",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1200&auto=format&fit=crop",
    badge: "Most Loved",
    availability: "Available Now",
    season: "All Seasons",
    weight: "Box size TBC",
    featured: true,
  },
  {
    id: "2",
    name: "Fresh Harvest Box",
    slug: "fresh-harvest-box",
    category: "Boxes",
    description: "Picked this morning, packed with care. The freshest taste of the garden, straight to your door.",
    longDescription: "When the garden is at its most abundant, the Fresh Harvest Box captures that moment. Vegetables are picked in the cool of the morning and packed the same day, so what arrives at your door is as close to the plant as possible. Crisp, vibrant and full of flavour — this is farm-fresh at its best.",
    price: "$XX.XX",
    priceNote: "Price to be confirmed",
    image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=1200&auto=format&fit=crop",
    badge: "Just Picked",
    availability: "Available Now",
    season: "Spring – Autumn",
    weight: "Box size TBC",
    featured: true,
  },
  {
    id: "3",
    name: "Garden Favourites",
    slug: "garden-favourites",
    category: "Boxes",
    description: "The vegetables our family grows again and again — the ones we cook with, share and love most.",
    longDescription: "Every garden has its favourites, and ours are the vegetables we return to season after season. The Garden Favourites box brings together the crops that never fail to please — the reliable, delicious staples that form the backbone of good home cooking. Grown with the same care as everything we harvest.",
    price: "$XX.XX",
    priceNote: "Price to be confirmed",
    image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?q=80&w=1200&auto=format&fit=crop",
    badge: "Family Favourite",
    availability: "Available Now",
    season: "All Seasons",
    weight: "Box size TBC",
    featured: true,
  },
  {
    id: "4",
    name: "Seasonal Produce Selection",
    slug: "seasonal-produce-selection",
    category: "Boxes",
    description: "A curated selection celebrating what's in season right now — the best of the patch, beautifully packed.",
    longDescription: "The Seasonal Produce Selection is our way of sharing the very best of the current season. Our family chooses the standout crops — the ones that look beautiful, taste incredible and truly belong to this moment in the garden. It's a box that tells the story of the season on your plate.",
    price: "$XX.XX",
    priceNote: "Price to be confirmed",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
    badge: "Chef's Pick",
    availability: "Seasonal",
    season: "Varies by Season",
    weight: "Box size TBC",
    featured: true,
  },
  {
    id: "5",
    name: "Leafy Greens Bundle",
    slug: "leafy-greens-bundle",
    category: "Greens",
    description: "Crisp, vibrant leaves picked at their freshest — salads, sautés and everything in between.",
    longDescription: "Our leafy greens are picked when they are at their most tender and vibrant. Grown in rich, healthy soil with rainwater support, they bring a freshness to the table that is hard to match. Perfect for salads, stir-fries, soups and smoothies.",
    price: "$XX.XX",
    priceNote: "Price to be confirmed",
    image: "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?q=80&w=1200&auto=format&fit=crop",
    badge: "Fresh Pick",
    availability: "Available Now",
    season: "Spring – Autumn",
    weight: "Bundle size TBC",
  },
  {
    id: "6",
    name: "Root Vegetable Collection",
    slug: "root-vegetable-collection",
    category: "Roots",
    description: "Earthy, hearty roots grown slowly in nourished soil — roasts, soups and slow cooking favourites.",
    longDescription: "Root vegetables reward patience. Grown slowly in our no-dig beds, they develop deep, earthy flavour that makes them the foundation of comforting cooking. From roasts to soups, these are the vegetables that turn simple meals into something special.",
    price: "$XX.XX",
    priceNote: "Price to be confirmed",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=1200&auto=format&fit=crop",
    badge: "Slow Grown",
    availability: "Available Now",
    season: "Autumn – Winter",
    weight: "Collection size TBC",
  },
  {
    id: "7",
    name: "Market Day Selection",
    slug: "market-day-selection",
    category: "Boxes",
    description: "The same beautiful produce we bring to local markets — when the harvest is abundant, it's yours.",
    longDescription: "When our garden produces a little extra goodness, we share it with our local community at markets across East Gippsland. The Market Day Selection brings that same abundance to your door — a generous mix of whatever the garden is offering in plenty.",
    price: "$XX.XX",
    priceNote: "Price to be confirmed",
    image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=1200&auto=format&fit=crop",
    badge: "Market Favourite",
    availability: "When Available",
    season: "Harvest Dependent",
    weight: "Selection size TBC",
  },
  {
    id: "8",
    name: "Weekend Harvest Box",
    slug: "weekend-harvest-box",
    category: "Boxes",
    description: "A generous weekend box of seasonal vegetables — everything you need for a week of fresh cooking.",
    longDescription: "The Weekend Harvest Box is made for people who love to cook with fresh ingredients through the week. Packed with a generous selection of seasonal vegetables, it gives you the flexibility to plan meals around what's freshest. Fill the fridge, fill the table, fill the week with good food.",
    price: "$XX.XX",
    priceNote: "Price to be confirmed",
    image: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=1200&auto=format&fit=crop",
    badge: "Great Value",
    availability: "Available Now",
    season: "All Seasons",
    weight: "Box size TBC",
  },
];

export const GROWING = [
  {
    name: "Leafy Greens",
    image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?q=80&w=900&auto=format&fit=crop",
    season: "Spring – Autumn",
    status: "Harvesting Now",
    description: "Tender, vibrant leaves grown in rich soil — picked at their freshest for salads and cooking.",
  },
  {
    name: "Root Vegetables",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=900&auto=format&fit=crop",
    season: "Autumn – Winter",
    status: "Growing Well",
    description: "Slow-grown roots developing deep, earthy flavour in our no-dig beds.",
  },
  {
    name: "Seasonal Vegetables",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=900&auto=format&fit=crop",
    season: "All Seasons",
    status: "Harvesting Now",
    description: "The best of each season — whatever is at its peak in the garden right now.",
  },
  {
    name: "Garden Favourites",
    image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=900&auto=format&fit=crop",
    season: "All Seasons",
    status: "Coming Soon",
    description: "The crops our family grows again and again — reliable, delicious and loved by all.",
  },
  {
    name: "Herbs & Aromatics",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=900&auto=format&fit=crop",
    season: "Spring – Summer",
    status: "Growing Well",
    description: "Fragrant herbs that lift every dish — fresh from the bed to your kitchen.",
  },
  {
    name: "Tomatoes & Fruiting Veg",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=900&auto=format&fit=crop",
    season: "Summer",
    status: "Coming Soon",
    description: "Sun-ripened fruiting vegetables, grown with patience for maximum flavour.",
  },
];

export const BLOG_POSTS = [
  {
    id: "1",
    title: "Why Seasonal Vegetables Taste Better",
    excerpt: "There's a reason food in season just tastes more alive. We explore why eating with the seasons matters — for flavour, for the land and for your table.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=900&auto=format&fit=crop",
    category: "Seasonal Living",
    readTime: "4 min read",
    date: "Demo Article",
  },
  {
    id: "2",
    title: "A Look Inside Our East Gippsland Garden",
    excerpt: "From dry paddock to thriving garden — a behind-the-scenes look at the beds, the soil and the daily work that brings our produce to life.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=900&auto=format&fit=crop",
    category: "From The Garden",
    readTime: "5 min read",
    date: "Demo Article",
  },
  {
    id: "3",
    title: "Why Healthy Soil Matters",
    excerpt: "Great vegetables start below the surface. Here's why we care so deeply about soil health — and how no-dig growing protects it.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=900&auto=format&fit=crop",
    category: "Sustainable Growing",
    readTime: "6 min read",
    date: "Demo Article",
  },
  {
    id: "4",
    title: "Our Approach To Sustainable Growing",
    excerpt: "No-dig beds, rainwater support and a no-chemical approach — how we grow with nature, not against it.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=900&auto=format&fit=crop",
    category: "Sustainable Growing",
    readTime: "5 min read",
    date: "Demo Article",
  },
  {
    id: "5",
    title: "What's Happening In The Garden This Season",
    excerpt: "A seasonal update from the patch — what's growing, what's coming and what we're most excited about right now.",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=900&auto=format&fit=crop",
    category: "Seasonal Updates",
    readTime: "3 min read",
    date: "Demo Article",
  },
  {
    id: "6",
    title: "From Paddock To Plate: Our Journey",
    excerpt: "How a dry paddock in East Gippsland became a garden that feeds our community — the story behind Home Grown Harvesting.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=900&auto=format&fit=crop",
    category: "Our Story",
    readTime: "7 min read",
    date: "Demo Article",
  },
];

export const FAQS = [
  {
    q: "Where is Home Grown Harvesting located?",
    a: "We're a family-owned business based in Bairnsdale, East Gippsland, Victoria, Australia. Our garden is in the heart of East Gippsland, and we're proud to grow fresh produce for our local community. [Placeholder — exact location details to be confirmed by the business.]",
  },
  {
    q: "How is your produce grown?",
    a: "We grow using sustainable no-dig methods, supported by rainwater, with a no-chemical approach. We focus on building healthy soil, working with nature, and growing vegetables the way they were meant to be grown — naturally and with care. [Placeholder — growing details to be confirmed.]",
  },
  {
    q: "What does seasonal produce mean?",
    a: "Seasonal produce means vegetables that are grown and harvested at the time of year when they naturally thrive. It means the freshest flavour, the best nutrition, and food that hasn't travelled far. Our boxes change with the seasons because our garden does. [Placeholder — seasonal calendar to be confirmed.]",
  },
  {
    q: "How do I order a seasonal box?",
    a: "Browse our Shop page, choose the box that suits you, add it to your cart and proceed to checkout. This is a demonstration website — ordering is simulated and no payment is collected. [Placeholder — ordering process to be confirmed by the business.]",
  },
  {
    q: "Do you deliver to homes and businesses?",
    a: "Yes — we deliver fresh produce directly to homes and businesses. [Placeholder — delivery areas, days and fees to be confirmed by the business. Do not rely on this demo for delivery details.]",
  },
  {
    q: "How does delivery work?",
    a: "Once you place an order, we'll confirm your delivery details with you directly. [Placeholder — delivery schedule, cut-off times and packaging details to be confirmed by the business.]",
  },
  {
    q: "How often does the available produce change?",
    a: "Our produce changes with the seasons and with each harvest. What we offer in spring will be different from winter — that's the joy of eating seasonally. Check our 'What's Growing' page for the latest updates. [Placeholder — update schedule to be confirmed.]",
  },
  {
    q: "Can I contact you about a specific order?",
    a: "Absolutely — we'd love to hear from you. Email us at homegrown.harvest@outlook.com.au or call 0431 708 129. You can also use our Contact page form. [Note: the existing website lists homegrown.harvest@outlook.com — please verify the correct email.]",
  },
];

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=2000&auto=format&fit=crop",
  family: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1200&auto=format&fit=crop",
  garden: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200&auto=format&fit=crop",
  harvest: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop",
  box: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=1200&auto=format&fit=crop",
  market: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=1200&auto=format&fit=crop",
  soil: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop",
  hands: "https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=1200&auto=format&fit=crop",
  landscape: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1600&auto=format&fit=crop",
  greens: "https://images.unsplash.com/photo-1518843875459-f738682238a6?q=80&w=1200&auto=format&fit=crop",
  carrots: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=1200&auto=format&fit=crop",
  tomatoes: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1200&auto=format&fit=crop",
  crate: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=1200&auto=format&fit=crop",
  field: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop",
};
