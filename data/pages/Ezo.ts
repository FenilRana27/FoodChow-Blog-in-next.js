import { PageData } from "@/types"

export const data: PageData = {
  slug: "ezo",

  // seo: {
  //   metaTitle: "FoodChow vs EZO: Which Is Better for Restaurant Billing & POS?",
  //   metaDescription: "Compare FoodChow and EZO to find the best restaurant billing and POS software.",
  //   keywords: ["foodchow ezo", "foodchow vs ezo", "restaurant billing software india"],
  // },
  
  
  hero: {
    pageTitle: "Comparison",
    breadcrumbLabel: "FoodChow and EZO : Powerful Combination for Restaurant Growth",
  },


  second: {
    title: "FoodChow vs <strong>EZO </strong> 2026: Which Restaurant POS System Should You Choose?",
    subtitle: "Both offer billing, GST compliance, and inventory tools.But when it comes to online ordering, scalability, and long-term growth, the differences become clear.",
    description: `
    Looking for the best POS system for restaurant operations in 2026?
    <a href="https://foodchow.com" target="_blank" class="text-teal-600 underline">FoodChow</a>
    and
    <a href="https://store.ezobooks.in" target="_blank" class="text-teal-600 underline">EZO POS</a>
    are popular choices but they serve different business goals.
  `,
    image1: "/first.webp",
    image1Alt: "Foodchow system for restaurants",
    image2: "/e1.jpg",
    image2Alt: "EZO POS Software",
  },

  third: {
    title: "What Is FoodChow POS Software?",
    description: "FoodChow is a cloud based point of sale designed for modern restaurants. It combines:",
    points: `• POS billing
• Inventory management
• Restaurant online ordering system
• Branded website & app
• Marketing tools`,
    footer: "FoodChow positions itself as a complete restaurant management software, not just a POS.",
    bestForTitle: "Best For:",
    bestForPoints: `• Multi-outlet restaurants
• Cloud kitchens
• Restaurants planning digital growth`,
    image: "/fdch.png",
    imageAlt: "Restaurant management challenges",
  },

  forth: {
    title: "What Is EZO POS Software?",
    description: "EZO POS focuses primarily on billing and inventory. It is known for:",
    points: `• Simple interface
• Strong inventory control
• GST-compliant billing
• Budget-friendly plans`,
    footer: "It works well for restaurants that mainly need billing + stock tracking.",
    bestForTitle: "Best For:",
    bestForPoints: `• Small restaurants
• Budget-conscious businesses
• Restaurants focused on internal operations`,
    image: "/ezo.png",
    imageAlt: "EZO POS Software",
  },

  fifth: {
    title: "FoodChow vs EZO POS Software (2026)",
    partnerLabel: "EZO POS",
    features: [
      { name: "Billing & GST", foodchow: true, partner: true },
      { name: "Inventory", foodchow: true, partner: true },
      { name: "KOT System", foodchow: true, partner: false },
      { name: "Online Ordering", foodchow: true, partner: false },
      { name: "Website & App", foodchow: true, partner: false },
      { name: "Cloud Based POS", foodchow: true, partner: true },
      { name: "Multi-Outlet", foodchow: true, partner: true },
      { name: "Reports & Analytics", foodchow: true, partner: true },
    ],
  },



  sixth: {
    title: "Why Growth-Focused Restaurants Prefer FoodChow",
    features: [
      {
        title: "Built-In Online Ordering",
        description: "Accept direct online orders from your own website and app.",
        icon: "/f4.png",
      },
      {
        title: "Advanced Digital KOT",
        description: "Orders flow directly to the kitchen, reducing delays and errors.",
        icon: "/f3.png",
      },
      {
        title: "Integrated Inventory Control",
        description: "Inventory linked directly to billing and recipes for better margin control.",
        icon: "/f2.png",
      },
      {
        title: "Multi-Outlet Scalability",
        description: "Manage all restaurant branches from one centralized dashboard.",
        icon: "/f1.png",
      },
    ],
  },



  seventh: {
    title: "Why Small Restaurants Prefer EZO",

    features: [
      {
        title: "Simple Billing Interface",
        description: "Easy GST-compliant billing system.",
        icon: "/fd5.png",
      },
      {
        title: "Strong Inventory Tracking",
        description: "Good for stock-focused businesses.",
        icon: "/a2.png",
      },
      {
        title: "Budget-Friendly Setup",
        description: "Affordable entry-level pricing.",
        icon: "/a5.png",
      },
      {
        title: "Offline Support & Stability",
        description: "Works even with limited internet connectivity, ensuring billing and operations continue without interruption.",
        icon: "/a4.jpg",
      },
    ],
  },



  eighth: {
    type: "textImage",
    bg: "#CFEBE9",

    title: "Billing Alone Is Not Enough in 2026",

    description: "Restaurants today need more than basic restaurant billing software. They need:",

    points: `GST-compliant billing<br/>
Kitchen Order Ticket (KOT) system<br/>
Inventory tracking<br/>
Online food ordering system for restaurants<br/>
Reports & analytics<br/>
Multi-outlet control`,

    extra: [
      "Many POS systems focus only on billing and stock.",
      "Modern restaurants need an integrated growth ecosystem.",
      "That’s why the foodchow vs Ezo comparison matters.",
    ],

    image: "/fd4.webp",
  },



  ninth: {
    type: "ezo",

    features: [
      {
        title: "Small Restaurant",
        description: "Needs billing + stock → EZO works well.",
        image: "/f6.png"
      },
      {
        title: "Café with Online Orders",
        description: "Needs digital presence → FoodChow stronger.",
        image: "/f7.png"
      },
      {
        title: "Cloud Kitchen",
        description: "Needs online ordering ecosystem → FoodChow recommended.",
        image: "/f8.png"
      },
      {
        title: "Multi-Outlet Brand",
        description: "Needs centralized reporting → FoodChow better suited.",
        image: "/f10.png"
      }
    ]
  },


  eleventh: {
    bg: "bg-[#d7e6e6]",

    title: "Pros and Considerations of FoodChow & EZO",

    prosTitle: "FoodChow Pros",

    pros: [
      "Complete restaurant management software",
      "Online ordering ecosystem",
      "Good for scaling",
      "Strong reporting"
    ],

    consTitle: "Considerations",

    cons: [
      "Higher cost than basic POS",
      "More features than very small restaurants may need"
    ]
  },


  twelve: {
    bg: "bg-[#d7e6e6]",

    prosTitle: "EZO Pros",

    pros: [
      "Simple interface",
      "Strong inventory focus",
      "Affordable pricing"
    ],

    consTitle: "Considerations",

    cons: [
      "Limited online ordering",
      "Fewer marketing tools",
      "Not built as full growth ecosystem"
    ]
  },


  fourteen: {
    faqs: [
      {
        question: "Which is better: FoodChow or EZO?",
        answer: "It depends on your goal. For billing simplicity, EZO works. For complete restaurant management and online ordering, FoodChow offers more."
      },
      {
        question: "Is FoodChow more expensive than EZO?",
        answer: "FoodChow pricing may be higher due to added features. EZO POS pricing can be lower for basic plans."
      },
      {
        question: "Does EZO support online ordering?",
        answer: "Not as a built-in ecosystem like FoodChow."
      },
      {
        question: "Is FoodChow good for small restaurants?",
        answer: "Yes, but evaluate if you need advanced features."
      },
      {
        question: "Which is the best restaurant point of sale system in 2026?",
        answer: "The best POS system for a restaurant depends on size, budget, and growth plan."
      },
      {
        question: "Are both systems cloud based?",
        answer: "Yes, both offer cloud based point of sale options."
      },
      {
        question: "Which POS is better for multi-outlet restaurants?",
        answer: "FoodChow provides stronger centralized management features."
      }
    ]
  },


  fifteen: {
    bg: "#d7e6e6",

    title: "Ready to Choose the Best POS for Your Restaurant ?",

    text: "Before deciding:",

    points: [
      "Compare features carefully",
      "Check demo versions",
      "Understand total cost",
      "Plan for future growth"
    ],

    highlight: "The best restaurant software is not just about billing",

    footer: "It’s about building a system that helps your restaurant grow in 2026 and beyond.",

    buttonText: "Book a Free Demo",
    buttonLink: "https://www.foodchow.com/free-demo"
  },
  
  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: []
  }
}