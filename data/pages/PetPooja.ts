import { PageData } from "@/types"

export const data: PageData = {
  slug: "petpooja",

  // seo: {
  //   metaTitle: "FoodChow and PetPooja: Powerful Combination for Restaurant Growth",
  //   metaDescription: "Learn how FoodChow and PetPooja work together to create a complete restaurant management and growth system.",
  //   keywords: ["foodchow petpooja", "foodchow vs petpooja", "restaurant POS integration"],
  // },
  hero: {
    pageTitle: "Comparison",
    breadcrumbLabel: "FoodChow and PetPooja : Powerful Combination for Restaurant Growth",
  },

  second: {
    title: "FoodChow and PetPooja: Powerful Combination for Restaurant Growth",
    description: `
    Looking for a comparison between 
    <a href="https://foodchow.com" target="_blank" class="text-teal-600 underline">FoodChow</a> 
    vs 
    <a href="https://petpooja.com" target="_blank" class="text-teal-600 underline">PetPooja</a>? 
    The truth is you don’t need to choose one.
    Together, they create a complete restaurant management and growth system.
    PetPooja handles billing and daily restaurant operations.
    FoodChow drives online ordering, direct customers, and repeat business.
  `,
    image1: "/first computer.png",
    image1Alt: "Foodchow system for restaurants",
    image2: "/second computer.png",
    image2Alt: "Petpooja Billing Software",
  },

  third: {
    title: "The Challenge: Billing Is Not Enough for Growth",
    description: "While billing is handled smoothly, a POS typically does not provide:",
    points: `❌ A single system for managing online orders from different channels
❌ Full use of customer data after the bill is generated
❌ Simple tools for marketing and customer communication
❌ A clear way to increase repeat orders`,
    image: "/third.png",
    imageAlt: "Restaurant management challenges",
  },

  // forth: {
  //   title: "The Real Challenge: Managing Restaurant Operations While Trying to Grow",
  //   subtitle: "Most restaurants manage operations efficiently — but growth needs a different engine.",
  //   leftCard: {
  //     title: "PetPooja: Operations Layer",
  //     color: "red",
  //     description: "This layer focuses on the internal daily operations of the restaurant. It ensures that everything inside the outlet runs smoothly and efficiently. It typically includes:",
  //     points: [
  //       "Billing and invoicing",
  //       "KOT (Kitchen Order Ticket) management",
  //       "Inventory tracking and stock control",
  //       "Tax and compliance handling",
  //       "Sales and performance reports",
  //     ],
  //     footer: "This operational backbone is managed by PetPooja POS, which handles the core in-store processes and keeps the restaurant running accurately and efficiently.",
  //   },
  //   rightCard: {
  //     title: "FoodChow: Growth Layer",
  //     color: "teal",
  //     description: "This layer focuses on customer experience, brand growth, and revenue expansion. It helps restaurants attract new customers and retain existing ones. It typically includes:",
  //     points: [
  //       "Online ordering systems",
  //       "Branded website and app presence",
  //       "Marketing and promotional tools",
  //       "Customer database and communication",
  //       "Repeat order strategies and loyalty building",
  //     ],
  //     footer: "This growth-focused layer is managed by FoodChow, which empowers restaurants to control their online presence and build direct relationships with customers.",
  //   },
  // },
  fifth: {
    title: "Feature Comparison: Why FoodChow + PetPooja Work Better Together",
    subtitle: "PetPooja manages your restaurant. FoodChow brings you more customers.",
    partnerLabel: "PetPooja",
    features: [
      { name: "Primary Role", foodchow: true, partner: true, together: true },
      { name: "Billing & Invoicing", foodchow: false, partner: true, together: true },
      { name: "Online Ordering", foodchow: true, partner: false, together: true },
      { name: "Customer Database", foodchow: true, partner: false, together: true },
      { name: "Marketing Tools", foodchow: true, partner: false, together: true },
      { name: "WhatsApp Automation", foodchow: true, partner: false, together: true },
      { name: "Loyalty & Offers", foodchow: true, partner: false, together: true },
      { name: "KDS", foodchow: true, partner: true, together: true },
      { name: "Inventory", foodchow: false, partner: true, together: true },
      { name: "Reports & Taxes", foodchow: false, partner: true, together: true },
    ],
  },


  sixth: {
    title: "How FoodChow Integrates with Petpooja to Grow Your Restaurant Faster",
    subtitle: "Connect your POS with powerful online ordering, marketing, and CRM tools to increase sales and automate operations.",
    buttonText: "Add FoodChow to Your POS Today",
    features: [
      {
        title: "Seamless Order Entry",
        description: "Customers can place orders from your website, branded mobile app, QR menu, and Google ordering, and every order is automatically synced with your POS.",
        icon: "/f4.png",
      },
      {
        title: "Automated Operations",
        description: "Orders go directly to the kitchen, stock updates in real time, and billing happens instantly through your POS — no manual work.",
        icon: "/f3.png",
      },
      {
        title: "Grow Sales Smartly",
        description: "Run targeted promotions, track customer behavior, and launch loyalty programs using real-time analytics.",
        icon: "/f2.png",
      },
      {
        title: "Scale Your Business",
        description: "Expand to multiple locations, increase repeat orders, and build a strong direct ordering channel without paying high commissions.",
        icon: "/f1.png",
      },
    ],
  },



  // seventh: {
  //   bg: "bg-[#A9C4C3]",
  //   logo: "/Group 4994.png",
  //   title: "What Is FoodChow ?",
  //   description: `
  //   FoodChow is an 
  //   <a href="https://foodchow.app/products/online-food-ordering-system/" target="_blank" rel="noopener noreferrer" class="text-blue-800 hover:text-black-700 underline font-semibold">
  //   online food ordering system
  //   </a>
  //   designed to help restaurants increase direct orders and build their own customer base. 
  //   It does not replace your billing software. It works alongside your existing POS like PetPooja.
  //   `,
  //   footer:
  //     "In simple terms: FoodChow helps restaurants grow sales, not just manage them.",
  //   features: [
  //     {
  //       title: "Branded Ordering Website",
  //       description:
  //         "Launch your own restaurant website with built-in online ordering to accept direct customer orders.",
  //       icon: "/g1.png",
  //     },
  //     {
  //       title: "Mobile Ordering Apps",
  //       description:
  //         "Offer Android and iOS apps so customers can order easily from their phones anytime.",
  //       icon: "/g2.png",
  //     },
  //     {
  //       title: "QR Code Ordering",
  //       description:
  //         "Enable contactless dine-in ordering through table QR codes to speed up service.",
  //       icon: "/g3.png",
  //     },
  //     {
  //       title: "WhatsApp Order Automation",
  //       description:
  //         "Automate order confirmations, updates, and promotions directly through WhatsApp.",
  //       icon: "/g4.png",
  //     },
  //     {
  //       title: "Marketing Campaign Tools",
  //       description:
  //         "Create targeted campaigns to promote new menus, deals, and seasonal offers.",
  //       icon: "/g5.png",
  //     },
  //     {
  //       title: "Loyalty & Offer Management",
  //       description:
  //         "Run discounts, promo codes, and loyalty programs to increase repeat business.",
  //       icon: "/g6.png",
  //     },
  //   ],
  // },
  eighth: {
    type: "cards",
    bg: "#d8b2b5",
    logo: "/plogo.png",

    title: "What Is PetPooja ?",

    subtitle: "PetPooja is a widely used restaurant billing software in India, trusted for smooth daily operations.",

    secondTitle: "Key PetPooja Features",

    footer: "PetPooja ensures operational efficiency and compliance.",

    features: [
      {
        title: "Fast Billing & Invoicing",
        description: "Generate accurate bills quickly during peak hours with smooth checkout and invoice handling.",
        image: "/p1.png",
      },
      {
        title: "KOT & Table Management",
        description: "Manage dine-in tables efficiently and send Kitchen Order Tickets directly to the kitchen.",
        image: "/p2.png",
      },
      {
        title: "Inventory & Stock Control",
        description: "Track stock levels in real time and reduce wastage with structured inventory management.",
        image: "/p3.png",
      },
      {
        title: "GST & Tax Compliance",
        description: "Create GST-compliant invoices and maintain proper tax records without manual effort.",
        image: "/p4.png",
      },
      {
        title: "Sales Performance Reports",
        description: "Access daily, weekly, and monthly sales reports for better decision-making.",
        image: "/p5.png",
      },
      {
        title: "Staff Role Management",
        description: "Assign roles and permissions to staff to maintain control and accountability.",
        image: "/p6.png",
      },
    ],
  },


  ninth: {
    type: "petpooja",
    images: {
      background: "/Ninth.png",
      overlay: "/first time.png",
      design: "/design.png",
      growth: "/growth.png",
      liveDemo: "/live demo.png",
    },
  },


  tenth: {
    title: "Real-World Use Cases",

    subtitle: "Examples of restaurants succeeding with this combined setup",

    columns: 3,

    features: [
      {
        title: "QR-Enabled Dine-In",
        description: "Guests scan and order from the table using QR codes, reducing staff load and speeding up service.",
        image: "/d1.png",
      },
      {
        title: "Cloud Kitchen Control",
        description: "Accept direct online orders and reduce heavy aggregator commissions to protect margins.",
        image: "/d2.png",
      },
      {
        title: "WhatsApp-Driven Cafes",
        description: "Run automated WhatsApp campaigns to promote offers and increase repeat orders.",
        image: "/d3.png",
      },
      {
        title: "Multi-Outlet Management",
        description: "Centralize direct orders across multiple branches while keeping billing structured.",
        image: "/d4.png",
      },
      {
        title: "Direct Brand Ownership",
        description: "Build your own customer database instead of relying only on third-party platforms.",
        image: "/d5.png",
      },
      {
        title: "Growing Local Restaurants",
        description: "Add online ordering without replacing existing billing systems or disrupting operations.",
        image: "/d6.png",
      },
    ],
  },


  eleventh: {
    bg: "bg-[#d7e6e6]",
    title: "Pros & Considerations of Integration",

    subtitle: "Practical benefits and real-world trade-offs to consider",

    prosTitle: "FoodChow & PetPooja Integration Pros",

    consTitle: "Considerations",

    pros: [
      "No need to replace existing POS",
      "Clear separation of roles",
      "Reduced aggregator dependency",
      "Strong customer ownership",
      "Higher direct order margins",
      "Scalable for multi-outlet growth"
    ],

    cons: [
      "Two systems to manage initially",
      "Basic setup required",
      "Minimal staff training needed",
      "Marketing results take time"
    ]
  },


  fourteen: {
    faqs: [
      {
        question: "Is FoodChow a replacement for PetPooja?",
        answer: "No. FoodChow works alongside PetPooja POS"
      },
      {
        question: "Can I use FoodChow without changing my POS?",
        answer: "Yes. It integrates with your existing system."
      },
      {
        question: "Does PetPooja support online ordering?",
        answer: "Limited. FoodChow is stronger for direct online ordering."
      },
      {
        question: "Can FoodChow reduce aggregator dependency?",
        answer: "Yes. Direct ordering is one of its biggest benefits"
      },
      {
        question: "Is this setup suitable for small restaurants?",
        answer: "Yes. Especially for cost-effective growth."
      }
    ]
  },


  fifteen: {
    bg: "#d7e6e6",
    title: "PetPooja for operations. Add FoodChow for growth.",

    intro: "If you’re on PetPooja, FoodChow is the missing growth layer — direct orders, lower commissions, real customer data.",

    buttonText: "Request Demo",
    buttonLink: "https://www.foodchow.com/free-demo"
  },
  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: []
  }
}





























// import { PageData } from "@/types"

// export const data: PageData = {
//   slug: "petpooja",

//   seo: {
//     metaTitle: "FoodChow and PetPooja: Powerful Combination for Restaurant Growth",
//     metaDescription: "Learn how FoodChow and PetPooja work together to create a complete restaurant management and growth system.",
//     keywords: ["foodchow petpooja", "foodchow vs petpooja", "restaurant POS integration"],
//   },

//   hero: {
//     pageTitle: "Comparision",
//     breadcrumbLabel: "FoodChow and PetPooja : Powerful Combination for Restaurant Growth",
//   },

//   second: {
//     title: "FoodChow and PetPooja: Powerful Combination",
//     subtitle: "for Restaurant Growth",
//     description: "The truth is you don't need to choose one. Together, they create a complete restaurant management and growth system. PetPooja handles billing and daily restaurant operations. FoodChow drives online ordering, direct customers, and repeat business.",
//     partnerName: "PetPooja",
//     partnerUrl: "https://petpooja.com",
//     image1: "/first computer.png",
//     image2: "/second computer.png",
//     image1Alt: "Foodchow system for restaurants",
//     image2Alt: "Petpooja Billing Software",
//   },

//   fifteen: {
//     heading: "What Is FoodChow POS Software?",
//     description: "FoodChow is a cloud based point of sale designed for modern restaurants. It combines:",
//     points: ["POS billing", "Inventory management", "Restaurant online ordering system", "Branded website & app", "Marketing tools"],
//     bestForLabel: "Best For:",
//     bestForPoints: ["Multi-outlet restaurants", "Cloud kitchens", "Restaurants planning digital growth"],
//     footer: "FoodChow positions itself as a complete restaurant management software, not just a POS.",
//     image: "/third.png",
//     imageAlt: "FoodChow Restaurant POS Software",
//   },

//   third: {
//     heading: "The Challenge: Billing Is Not Enough for Growth",
//     description: "While billing is handled smoothly, a POS typically does not provide:",
//     challenges: [
//       "A single system for managing online orders from different channels",
//       "Full use of customer data after the bill is generated",
//       "Simple tools for marketing and customer communication",
//       "A clear way to increase repeat orders",
//     ],
//     image: "/third.png",
//   },

//   forth: {
//     title: "The Real Challenge: Managing Restaurant Operations While Trying to Grow",
//     subtitle: "Most restaurants manage operations efficiently — but growth needs a different engine.",
//     leftCard: {
//       title: "PetPooja: Operations Layer",
//       color: "red",
//       description: "This layer focuses on the internal daily operations of the restaurant. It ensures that everything inside the outlet runs smoothly and efficiently. It typically includes:",
//       points: ["Billing and invoicing", "KOT (Kitchen Order Ticket) management", "Inventory tracking and stock control", "Tax and compliance handling", "Sales and performance reports"],
//       footer: "This operational backbone is managed by PetPooja POS, which handles the core in-store processes and keeps the restaurant running accurately and efficiently.",
//     },
//     rightCard: {
//       title: "FoodChow: Growth Layer",
//       color: "teal",
//       description: "This layer focuses on customer experience, brand growth, and revenue expansion. It helps restaurants attract new customers and retain existing ones. It typically includes:",
//       points: ["Online ordering systems", "Branded website and app presence", "Marketing and promotional tools", "Customer database and communication", "Repeat order strategies and loyalty building"],
//       footer: "This growth-focused layer is managed by FoodChow, which empowers restaurants to control their online presence and build direct relationships with customers.",
//     },
//   },

//   fifth: {
//     title: "Feature Comparison: Why FoodChow + PetPooja Work Better Together",
//     subtitle: "PetPooja manages your restaurant. FoodChow brings you more customers.",
//     partnerLabel: "PetPooja",
//     features: [
//       { name: "Primary Role",        foodchow: true,  partner: true,  together: true },
//       { name: "Billing & Invoicing", foodchow: false, partner: true,  together: true },
//       { name: "Online Ordering",     foodchow: true,  partner: false, together: true },
//       { name: "Customer Database",   foodchow: true,  partner: false, together: true },
//       { name: "Marketing Tools",     foodchow: true,  partner: false, together: true },
//       { name: "WhatsApp Automation", foodchow: true,  partner: false, together: true },
//       { name: "Loyalty & Offers",    foodchow: true,  partner: false, together: true },
//       { name: "KDS",                 foodchow: true,  partner: true,  together: true },
//       { name: "Inventory",           foodchow: false, partner: true,  together: true },
//       { name: "Reports & Taxes",     foodchow: false, partner: true,  together: true },
//     ],
//   },

//   sixth: {
//     title: "How FoodChow Integrates with PetPooja to Grow Your Restaurant Faster",
//     subtitle: "Connect your POS with powerful online ordering, marketing, and CRM tools to increase sales and automate operations.",
//     ctaText: "Add FoodChow to Your POS Today",
//     features: [
//       { title: "Seamless Order Entry",  description: "Customers can place orders from your website, branded mobile app, QR menu, and Google ordering, and every order is automatically synced with your POS.", icon: "/f4.png" },
//       { title: "Automated Operations", description: "Orders go directly to the kitchen, stock updates in real time, and billing happens instantly through your POS — no manual work.", icon: "/f3.png" },
//       { title: "Grow Sales Smartly",   description: "Run targeted promotions, track customer behavior, and launch loyalty programs using real-time analytics.", icon: "/f2.png" },
//       { title: "Scale Your Business",  description: "Expand to multiple locations, increase repeat orders, and build a strong direct ordering channel without paying high commissions.", icon: "/f1.png" },
//     ],
//   },

//   seventh: {
//     title: "What Is FoodChow?",
//     description: "designed to help restaurants increase direct orders and build their own customer base. It does not replace your billing software. It works alongside your existing POS like PetPooja.",
//     partnerName: "PetPooja",
//     footerText: "In simple terms: FoodChow helps restaurants grow sales, not just manage them.",
//     features: [
//       { title: "Branded Ordering Website",   description: "Launch your own restaurant website with built-in online ordering to accept direct customer orders.", icon: "/g1.png" },
//       { title: "Mobile Ordering Apps",       description: "Offer Android and iOS apps so customers can order easily from their phones anytime.", icon: "/g2.png" },
//       { title: "QR Code Ordering",           description: "Enable contactless dine-in ordering through table QR codes to speed up service.", icon: "/g3.png" },
//       { title: "WhatsApp Order Automation",  description: "Automate order confirmations, updates, and promotions directly through WhatsApp.", icon: "/g4.png" },
//       { title: "Marketing Campaign Tools",   description: "Create targeted campaigns to promote new menus, deals, and seasonal offers.", icon: "/g5.png" },
//       { title: "Loyalty & Offer Management", description: "Run discounts, promo codes, and loyalty programs to increase repeat business.", icon: "/g6.png" },
//     ],
//   },

//   eighth: {
//     logoSrc: "/plogo.png",
//     logoAlt: "PetPooja Logo",
//     bgColor: "#d8b2b5",
//     title: "What Is PetPooja?",
//     description: "PetPooja is a widely used restaurant billing software in India, trusted for smooth daily operations.",
//     featuresTitle: "Key PetPooja Features",
//     footerText: "PetPooja ensures operational efficiency and compliance.",
//     features: [
//       { title: "Fast Billing & Invoicing",  description: "Generate accurate bills quickly during peak hours with smooth checkout and invoice handling.", image: "/p1.png" },
//       { title: "KOT & Table Management",    description: "Manage dine-in tables efficiently and send Kitchen Order Tickets directly to the kitchen.", image: "/p2.png" },
//       { title: "Inventory & Stock Control", description: "Track stock levels in real time and reduce wastage with structured inventory management.", image: "/p3.png" },
//       { title: "GST & Tax Compliance",      description: "Create GST-compliant invoices and maintain proper tax records without manual effort.", image: "/p4.png" },
//       { title: "Sales Performance Reports", description: "Access daily, weekly, and monthly sales reports for better decision-making.", image: "/p5.png" },
//       { title: "Staff Role Management",     description: "Assign roles and permissions to staff to maintain control and accountability.", image: "/p6.png" },
//     ],
//   },

//   sixteen: {
//     title: "Where PetPooja Fits Better",
//     features: [
//       { title: "Fast Billing Operations", description: "Optimized for high-speed restaurant billing during peak hours.", icon: "/f4.png" },
//       { title: "KOT Management",          description: "Kitchen Order Tickets sent directly to kitchen staff.", icon: "/f3.png" },
//       { title: "GST Compliance",          description: "Auto GST-compliant invoices with zero manual effort.", icon: "/f2.png" },
//       { title: "Staff Role Management",   description: "Assign roles and permissions to maintain accountability.", icon: "/f1.png" },
//     ],
//   },

//   tenth: {
//     title: "Real-World Use Cases",
//     subtitle: "Examples of restaurants succeeding with this combined setup",
//     features: [
//       { title: "QR-Enabled Dine-In",       description: "Guests scan and order from the table using QR codes, reducing staff load and speeding up service.", image: "/d1.png" },
//       { title: "Cloud Kitchen Control",     description: "Accept direct online orders and reduce heavy aggregator commissions to protect margins.", image: "/d2.png" },
//       { title: "WhatsApp-Driven Cafes",     description: "Run automated WhatsApp campaigns to promote offers and increase repeat orders.", image: "/d3.png" },
//       { title: "Multi-Outlet Management",   description: "Centralize direct orders across multiple branches while keeping billing structured.", image: "/d4.png" },
//       { title: "Direct Brand Ownership",    description: "Build your own customer database instead of relying only on third-party platforms.", image: "/d5.png" },
//       { title: "Growing Local Restaurants", description: "Add online ordering without replacing existing billing systems or disrupting operations.", image: "/d6.png" },
//     ],
//   },

//   thirteen: {
//     title: "Pros & Considerations of Integration",
//     subtitle: "Practical benefits and real-world trade-offs to consider",
//     pros: [
//       "No need to replace existing POS",
//       "Clear separation of roles",
//       "Reduced aggregator dependency",
//       "Strong customer ownership",
//       "Higher direct order margins",
//       "Scalable for multi-outlet growth",
//     ],
//     considerations: [
//       "Two systems to manage initially",
//       "Basic setup required",
//       "Minimal staff training needed",
//       "Marketing results take time",
//     ],
//   },

//   seventeen: {
//     prosTitle: "PetPooja Pros",
//     pros: ["Widely used in India", "Fast billing interface", "Strong KOT management", "Inventory tracking built-in"],
//     considerationsTitle: "Considerations",
//     considerations: ["Limited online ordering", "No built-in marketing tools", "Less customer data control"],
//   },

//   eighteen: {
//     title: "Final Thought : It Depends on Your Business Focus",
//     description1: "Designed specifically for restaurant workflows, order flow, and customer experience.",
//     description2: "Both tools are useful. But they are built differently.",
//     comparison: "PetPooja → Operations-focused POS for restaurant billing.\nFoodChow → Restaurant growth & online ordering software.",
//     leftCard: {
//       title: "If your priority is:",
//       points: ["Restaurant operations", "Fast POS", "Table & kitchen management", "Multi-outlet growth", "Online order expansion"],
//       footer: "FoodChow is generally more suitable",
//     },
//     rightCard: {
//       title: "If your priority is:",
//       points: ["In-store billing only", "KOT management", "Basic inventory", "Single location setup"],
//       footer: "PetPooja may be enough.",
//     },
//   },

//   faqs: [
//     { question: "Is FoodChow a replacement for PetPooja?",       answer: "No. FoodChow works alongside PetPooja POS. PetPooja handles your billing and daily operations. FoodChow adds online ordering, marketing, and customer growth on top of it." },
//     { question: "Can I use FoodChow without changing my POS?",   answer: "Yes. It integrates with your existing system. No need to change or replace anything." },
//     { question: "Does PetPooja support online ordering?",        answer: "Limited. FoodChow is stronger for direct online ordering — your own website and app — without paying commissions." },
//     { question: "Can FoodChow reduce aggregator dependency?",    answer: "Yes. Direct ordering is one of its biggest benefits. Build your own customer base over time." },
//     { question: "Is this setup suitable for small restaurants?", answer: "Yes. Especially for cost-effective growth. Small restaurants benefit the most as they can compete with big brands." },
//   ],

//   twelv: {
//     title: "PetPooja for operations. Add FoodChow for growth.",
//     subtitle: "If you're on PetPooja, FoodChow is the missing growth layer — direct orders, lower commissions, real customer data.",
//     ctaText: "Request Demo",
//     ctaLink: "https://www.foodchow.com/free-demo",
//   },
// }