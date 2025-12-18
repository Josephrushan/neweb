
import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Types ---
export interface Item {
  id: string | number;
  title: string;
  category: string;
  description: string;
  price: number; // Numeric price for calculations
  priceDisplay?: string; // String display (e.g. "Free", "$29.00")
  mediaUrl: string;
  mediaType: 'image' | 'video';
  tags?: string[];
  features?: string[]; // For industries/pricing tiers
}

export interface QuoteItem extends Item {
  quantity: number;
}

interface DataContextType {
  services: Item[];
  products: Item[];
  industries: Item[];
  printItems: Item[];
  merchandiseItems: Item[];
  quoteItems: QuoteItem[];
  updateItem: (type: 'service' | 'product' | 'industry' | 'print' | 'merchandise', updatedItem: Item) => void;
  addItem: (type: 'service' | 'product' | 'industry' | 'print' | 'merchandise', newItem: Item) => void;
  deleteItem: (type: 'service' | 'product' | 'industry' | 'print' | 'merchandise', id: string | number) => void;
  addToQuote: (item: Item) => void;
  removeFromQuote: (id: string | number) => void;
  updateQuoteQuantity: (id: string | number, delta: number) => void;
  clearQuote: () => void;
  getCartTotal: () => number;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// --- Initial Data ---
const initialServices: Item[] = [
  // Mobile App
  { 
    id: 101, 
    title: "Prototyping", 
    category: "Mobile App Development", 
    description: "Rapid interactive high-fidelity prototypes. This phase involves User Experience (UX) research, wireframing, and creating a click-through prototype (in Figma/Sketch) to test user flow and validate the product concept before any code is written.", 
    price: 15000, 
    priceDisplay: "R15,000",
    mediaType: 'image', 
    mediaUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop", 
    tags: ["Wireframing", "User Testing"] 
  },
  { 
    id: 1, 
    title: "Native App Development", 
    category: "Mobile App Development", 
    description: "High-performance native applications for iOS (Swift/Kotlin) and Android (Java/Kotlin). This is the most expensive method as it requires two separate, specialised teams/developers building two distinct applications.", 
    price: 150000, 
    priceDisplay: "R150,000 – R500,000",
    mediaType: 'video', 
    mediaUrl: "https://cdn.dribbble.com/userupload/45015746/file/998c53e15de196bcbcb3c7f4dc1b99f1.mp4", 
    tags: ["Swift", "Kotlin"] 
  },
  { 
    id: 102, 
    title: "Cross-Platform Dev", 
    category: "Mobile App Development", 
    description: "React Native and Flutter applications. Building a single codebase that runs on both iOS and Android.", 
    price: 150000, 
    priceDisplay: "R150,000 – R500,000",
    mediaType: 'image', 
    mediaUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1000&auto=format&fit=crop", 
    tags: ["React Native", "Flutter"] 
  },
  { 
    id: 103, 
    title: "Backend Development", 
    category: "Mobile App Development", 
    description: "Scalable server-side infrastructure. This covers setting up the database, writing the Application Programming Interfaces (APIs) for the app to talk to the server, and ensuring the platform is secure and scalable.", 
    price: 50000, 
    priceDisplay: "R50,000 – R150,000+",
    mediaType: 'image', 
    mediaUrl: "https://images.unsplash.com/photo-1558494949-ef526b01201b?q=80&w=1000&auto=format&fit=crop", 
    tags: ["API", "Database"] 
  },
  
  // Web Dev
  { id: 201, title: "Landing Page", category: "Web Development", description: "High-conversion landing pages.", price: 1200, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1000&auto=format&fit=crop", tags: ["Conversion", "Design"] },
  { id: 2, title: "Web Applications", category: "Web Development", description: "Scalable, secure web platforms.", price: 8500, mediaType: 'video', mediaUrl: "https://res.cloudinary.com/dpjpfxrsl/video/upload/v1764797021/original-425acdd37a86724e7b923bd365833c93_da3opr.mp4", tags: ["Full-Stack", "PWA"] },
  { id: 202, title: "Dashboard Design", category: "Web Development", description: "Custom CMS interfaces for website management.", price: 8500, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop", tags: ["Data Viz", "CMS"] },
  { id: 203, title: "Web Design", category: "Web Development", description: "Professional standard website presence for your business.", price: 3500, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop", tags: ["UI", "Responsive"] },
  { id: 204, title: "Dynamic Website", category: "Web Development", description: "High-performance interactive websites built with React and Angular.", price: 7000, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop", tags: ["React", "Angular"] },
  { id: 205, title: "E-commerce Website", category: "Web Development", description: "Robust online stores.", price: 8500, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1000&auto=format&fit=crop", tags: ["Shopify", "Payment"] },

  // Animation
  { 
    id: 301, 
    title: "Explainer Videos", 
    category: "Animation", 
    description: "Scripting, custom characters, voice-over artist, animation style, production quality.", 
    price: 25000,
    priceDisplay: "R25,000 / min",
    mediaType: 'image', 
    mediaUrl: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=1000&auto=format&fit=crop", 
    tags: ["Motion", "Script"] 
  },
  { 
    id: 302, 
    title: "2D Animation", 
    category: "Animation", 
    description: "Complexity of animation, number of custom assets, character design, revisions.", 
    price: 10000, 
    priceDisplay: "R10,000 - R30,000 / min",
    mediaType: 'video', 
    mediaUrl: "https://res.cloudinary.com/dpjpfxrsl/video/upload/v1764788553/Visualmotion3d_1_tetw5g.mp4", 
    tags: ["Illustration", "Rigging"] 
  },
  { 
    id: 303, 
    title: "Logo Animation", 
    category: "Animation", 
    description: "Length (usually 5-10 seconds), 2D vs. 3D, complexity of effects.", 
    price: 1500, 
    priceDisplay: "R1,500",
    mediaType: 'image', 
    mediaUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop", 
    tags: ["Brand", "Intro"] 
  },
  { 
    id: 3, 
    title: "3D Animation", 
    category: "Animation", 
    description: "Level of realism, complexity of 3D modeling/texturing/rigging, rendering time, physics simulations.", 
    price: 30000,
    priceDisplay: "R30,000 / min",
    mediaType: 'video', 
    mediaUrl: "https://res.cloudinary.com/dpjpfxrsl/video/upload/v1764788553/Visualmotion3d_1_tetw5g.mp4", 
    tags: ["WebGL", "Render"] 
  },
  
  // Brand Design
  { id: 401, title: "Logo Design", category: "Brand Design", description: "Timeless visual identity.", price: 900, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1626785774573-4b799314346d?q=80&w=1000&auto=format&fit=crop", tags: ["Vector", "Identity"] },
  { id: 4, title: "Brand Identity", category: "Brand Design", description: "Comprehensive visual systems.", price: 2500, mediaType: 'video', mediaUrl: "https://res.cloudinary.com/dpjpfxrsl/video/upload/v1764797857/large-889aef9067cd9a4c05b7b068636aafc6_sigvi8.mp4", tags: ["Guidelines", "Strategy"] },

  // 3D Visualization
  { 
    id: 501, 
    title: "Product 3D Rendering", 
    category: "3D Visualization", 
    description: "High-quality, photorealistic renders of a single product. Includes detailed 3D modeling, texturing (glass, metal, fabric), lighting, and post-production.", 
    price: 1500, 
    priceDisplay: "R1,500 / image",
    mediaType: 'image', 
    mediaUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop", 
    tags: ["3D", "Render"] 
  },
  { 
    id: 502, 
    title: "Product 3D Animation", 
    category: "3D Visualization", 
    description: "Creating a video that shows the product in motion, assembly, or its features in action.", 
    price: 30000, 
    priceDisplay: "R30,000 / min",
    mediaType: 'video', 
    mediaUrl: "https://res.cloudinary.com/dpjpfxrsl/video/upload/v1764788553/Visualmotion3d_1_tetw5g.mp4", 
    tags: ["Motion", "Product"] 
  },
  { 
    id: 503, 
    title: "Architectural Visualization", 
    category: "3D Visualization", 
    description: "Photorealistic views of unbuilt property. Includes 3D modeling, environmental lighting, landscaping, texturing, and asset population.", 
    price: 1500, 
    priceDisplay: "R1,500+ / image",
    mediaType: 'image', 
    mediaUrl: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1000&auto=format&fit=crop", 
    tags: ["Architecture", "Interior"] 
  },
  { 
    id: 504, 
    title: "Architectural Walkthrough", 
    category: "3D Visualization", 
    description: "A video that guides the viewer through the property or around the exterior. Price driven by quality, complexity, and length.", 
    price: 2000, 
    priceDisplay: "R2,000+ / sec",
    mediaType: 'video', 
    mediaUrl: "https://res.cloudinary.com/dpjpfxrsl/video/upload/v1764788553/Visualmotion3d_1_tetw5g.mp4", 
    tags: ["Walkthrough", "Real Estate"] 
  },

  // Photography
  { id: 601, title: "Commercial Photography", category: "Photography", description: "High-end commercial and product photography.", price: 1500, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1000&auto=format&fit=crop", tags: ["Photo", "Studio"] },
  { id: 602, title: "Event Photography", category: "Photography", description: "Professional coverage for corporate events.", price: 2500, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop", tags: ["Event", "Corporate"] },
];

const initialProducts: Item[] = [
  { id: 'p1', title: "The Art of Digital UI", category: "Books", price: 29, priceDisplay: "$29.00", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop", description: "Guide to modern interface design.", tags: ["Design", "eBook"] },
  { id: 'p2', title: "React Native Mastery", category: "Books", price: 35, priceDisplay: "$35.00", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800&auto=format&fit=crop", description: "Building cross-platform apps.", tags: ["Dev", "Mobile"] },
  { id: 'p3', title: "FocusFlow", category: "Apps", price: 0, priceDisplay: "Free", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop", description: "Productivity timer app.", tags: ["iOS", "Utility"] },
  { id: 'p4', title: "BudgetMaster Pro", category: "Apps", price: 4.99, priceDisplay: "$4.99", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=800&auto=format&fit=crop", description: "Financial health tracker.", tags: ["Android", "Finance"] },
  { id: 'p5', title: "Cinematic LUTs Vol. 1", category: "Productions", price: 24, priceDisplay: "$24.00", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=800&auto=format&fit=crop", description: "Color grading presets.", tags: ["Video", "Assets"] },
  { id: 'p6', title: "3D Abstract Pack", category: "Productions", price: 45, priceDisplay: "$45.00", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", description: "High-quality rendered shapes.", tags: ["3D", "Assets"] },
];

const initialIndustries: Item[] = [
  { id: 'ind1', title: "E-Learning", category: "E-Learning", description: "Immersive learning management systems.", price: 10000, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1000&auto=format&fit=crop", features: ["LMS Development", "Gamification"] },
  { id: 'ind2', title: "Healthcare", category: "Healthcare", description: "Secure digital health tools.", price: 15000, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop", features: ["HIPAA Compliant", "Telemedicine"] },
  { id: 'ind3', title: "Point of Sales", category: "Point of Sales", description: "Next-gen retail intelligence.", price: 12000, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=1000&auto=format&fit=crop", features: ["Cloud POS", "Inventory"] },
];

const initialPrintItems: Item[] = [
  { id: 'pr1', title: "Premium Business Cards", category: "Stationery", description: "Soft-touch matte finish with spot UV. Make a lasting first impression.", price: 450, priceDisplay: "R450 / 100", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1596276122653-651a3898309f?q=80&w=800&auto=format&fit=crop", tags: ["Print", "Branding"] },
  { id: 'pr2', title: "A5 Flyers (Gloss)", category: "Marketing", description: "High-quality gloss flyers for events and promotions.", price: 850, priceDisplay: "R850 / 500", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1586075010923-2dd45eeed858?q=80&w=800&auto=format&fit=crop", tags: ["Events", "Promo"] },
  { id: 'pr3', title: "Vinyl Stickers", category: "Stickers & Labels", description: "Die-cut custom shape vinyl stickers. Weatherproof and durable.", price: 1200, priceDisplay: "R1200 / 200", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1616611840003-7a9809939e6e?q=80&w=800&auto=format&fit=crop", tags: ["Stickers", "Die-cut"] },
  { id: 'pr4', title: "Roll-up Banner", category: "Large Format", description: "Premium retractable banner stand. Includes carry bag.", price: 1500, priceDisplay: "R1500 ea", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1565514020125-9a84a9194262?q=80&w=800&auto=format&fit=crop", tags: ["Events", "Display"] },
  // New Items
  { id: 'pr5', title: "Custom T-Shirts", category: "Apparel", description: "Screen printed or DTG custom T-shirts. High quality cotton.", price: 250, priceDisplay: "From R250", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop", tags: ["Apparel", "Print"] },
  { id: 'pr6', title: "Custom Hoodies", category: "Apparel", description: "Premium heavyweight hoodies with custom print or embroidery.", price: 550, priceDisplay: "From R550", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop", tags: ["Apparel", "Winter"] },
  { id: 'pr7', title: "Custom Jackets", category: "Apparel", description: "Branded jackets for corporate teams or events.", price: 850, priceDisplay: "From R850", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop", tags: ["Apparel", "Corporate"] },
  { id: 'pr8', title: "Round Labels", category: "Stickers & Labels", description: "Custom round labels on a roll. Gloss or matte finish.", price: 450, priceDisplay: "R450 / 500", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1616611840003-7a9809939e6e?q=80&w=800&auto=format&fit=crop", tags: ["Labels", "Branding"] },
  { id: 'pr9', title: "Product Packaging", category: "Packaging", description: "Custom printed product boxes and sleeves.", price: 45, priceDisplay: "From R45", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1631454593874-8454659eb070?q=80&w=800&auto=format&fit=crop", tags: ["Packaging", "Retail"] },
  { id: 'pr10', title: "Custom Signs", category: "Large Format", description: "Correx, Forex, or Dibond signs for indoor and outdoor use.", price: 350, priceDisplay: "From R350", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1563290748-03859640da80?q=80&w=800&auto=format&fit=crop", tags: ["Signage", "Outdoor"] },
  { id: 'pr11', title: "Custom Packaging (Bespoke)", category: "Packaging", description: "Fully customized premium packaging solutions.", price: 0, priceDisplay: "Custom Quote", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=800&auto=format&fit=crop", tags: ["Premium", "Bespoke"] },
  { id: 'pr12', title: "Tote Bags", category: "Apparel", description: "Printed canvas tote bags. Great for events and merch.", price: 95, priceDisplay: "From R95", mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1597484662317-9bd7bdda2907?q=80&w=800&auto=format&fit=crop", tags: ["Bags", "Eco"] },
];

const initialMerchandiseItems: Item[] = [
  { id: 'm1', title: "Visualmotion Hoodie", category: "Apparel", description: "Premium cotton hoodie with embroidered logo. Unisex fit.", price: 650, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop", tags: ["Apparel", "Branded"] },
  { id: 'm2', title: "Classic T-Shirt", category: "Apparel", description: "Heavyweight cotton tee in black or white. Durable print.", price: 350, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop", tags: ["Apparel", "Casual"] },
  { id: 'm3', title: "Travel Mug", category: "Accessories", description: "Insulated stainless steel travel mug. Keeps drinks hot for 6 hours.", price: 250, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=800&auto=format&fit=crop", tags: ["Accessories", "Coffee"] },
  { id: 'm4', title: "Dad Cap", category: "Accessories", description: "Embroidered cotton twill cap with adjustable strap.", price: 200, mediaType: 'image', mediaUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop", tags: ["Accessories", "Headwear"] },
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<Item[]>(initialServices);
  const [products, setProducts] = useState<Item[]>(initialProducts);
  const [industries, setIndustries] = useState<Item[]>(initialIndustries);
  const [printItems, setPrintItems] = useState<Item[]>(initialPrintItems);
  const [merchandiseItems, setMerchandiseItems] = useState<Item[]>(initialMerchandiseItems);
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);

  const updateItem = (type: 'service' | 'product' | 'industry' | 'print' | 'merchandise', updatedItem: Item) => {
    if (type === 'service') setServices(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i));
    if (type === 'product') setProducts(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i));
    if (type === 'industry') setIndustries(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i));
    if (type === 'print') setPrintItems(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i));
    if (type === 'merchandise') setMerchandiseItems(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i));
  };

  const addItem = (type: 'service' | 'product' | 'industry' | 'print' | 'merchandise', newItem: Item) => {
    if (type === 'service') setServices(prev => [...prev, newItem]);
    if (type === 'product') setProducts(prev => [...prev, newItem]);
    if (type === 'industry') setIndustries(prev => [...prev, newItem]);
    if (type === 'print') setPrintItems(prev => [...prev, newItem]);
    if (type === 'merchandise') setMerchandiseItems(prev => [...prev, newItem]);
  };

  const deleteItem = (type: 'service' | 'product' | 'industry' | 'print' | 'merchandise', id: string | number) => {
    if (type === 'service') setServices(prev => prev.filter(i => i.id !== id));
    if (type === 'product') setProducts(prev => prev.filter(i => i.id !== id));
    if (type === 'industry') setIndustries(prev => prev.filter(i => i.id !== id));
    if (type === 'print') setPrintItems(prev => prev.filter(i => i.id !== id));
    if (type === 'merchandise') setMerchandiseItems(prev => prev.filter(i => i.id !== id));
  };

  const addToQuote = (item: Item) => {
    setQuoteItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromQuote = (id: string | number) => {
    setQuoteItems(prev => prev.filter(i => i.id !== id));
  };

  const updateQuoteQuantity = (id: string | number, delta: number) => {
    setQuoteItems(prev => prev.map(i => {
      if (i.id === id) {
        return { ...i, quantity: Math.max(1, i.quantity + delta) };
      }
      return i;
    }));
  };

  const clearQuote = () => {
    setQuoteItems([]);
  };

  const getCartTotal = () => {
    return quoteItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  };

  return (
    <DataContext.Provider value={{
      services, products, industries, printItems, merchandiseItems, quoteItems,
      updateItem, addItem, deleteItem,
      addToQuote, removeFromQuote, updateQuoteQuantity, clearQuote, getCartTotal
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within a DataProvider");
  return context;
};
