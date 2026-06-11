import { PageData } from "@/types"

export const data: PageData = {
  slug: "vyapar",

  hero: {
    pageTitle: "Comparison",
    breadcrumbLabel: "FoodChow and Vyapar : Powerful Combination for Restaurant Growth",
  },

  second: {
    title: "FoodChow vs <strong>Vyapar</strong>: Which Is Better for Restaurant Billing & POS?",
    subtitle: "Billing mistakes, slow POS systems, and poor inventory tracking can directly affect restaurant profits.",
    description: `
    Many restaurant owners compare 
    <a href="https://foodchow.com" target="_blank" class="text-teal-600 underline">FoodChow</a> 
    vs 
    <a href="https://vyaparapp.in" target="_blank" class="text-teal-600 underline">Vyapar</a> 
    when choosing billing software. Both are popular in India.
    But they are built for different priorities.
    The real question is: Do you need restaurant-focused POS, or accounting-focused billing?
  `,
    image1: "/first.webp",
    image1Alt: "Foodchow system for restaurants",
    image2: "/second.png",
    image2Alt: "Vyapar Billing Software",
  },


  third: {
    title: "FoodChow: Restaurant-Focused POS Software",
    description: "FoodChow is built specifically for restaurants, cafés, QSRs, and cloud kitchens. It provides:",
    points: `• Full restaurant POS system
• GST billing
• Table & KOT management
• Inventory tracking (food-focused)
• Online ordering integration
• Multi-outlet control
• Reports & analytics`,
    footer: "It focuses on restaurant operations first.",
    image: "/sales-page-main_img.webp",
    imageAlt: "Restaurant management challenges",
  },


  forth: {
    title: "Vyapar: Accounting & Billing Software",
    description: "Vyapar is a general business accounting and billing tool used across industries. It offers:",
    points: `• GST invoice generation
• Inventory tracking
• Expense management
• Accounting reports
• Basic sales reports`,
    footer: "It is strong in accounting but not built specifically for restaurant workflows.",
    image: "/new.avif",
    imageAlt: "Vyapar Accounting Software",
  },


  fifth: {
    variant: "cards",
    title: "CORE DIFFERENCE IN APPROACH Restaurant POS vs Accounting Software",

    leftCard: {
      title: "FoodChow: Restaurant Operations & Growth Layer",
      description: "Designed specifically for restaurant workflows, order flow, and customer experience.",
      points: [
        "Table Management & KOT System",
        "Kitchen Coordination & Order Flow",
        "Fast POS Billing Interface",
        "Online Ordering Integration",
        "Restaurant-Focused Workflow",
      ],
      footer: "Operations are handled",
    },

    rightCard: {
      title: "Vyapar: Accounting & Compliance Layer",
      description: "Built primarily for managing financial records and business compliance.",
      points: [
        "GST Billing & Invoice Generation",
        "Expense Tracking & Bookkeeping",
        "Financial Reporting & Profit Analysis",
        "Stock & Inventory Records",
        "Business Accounting Management",
      ],
      footer: "This is where combining FoodChow with Vyapar starts to make practical sense.",
    },

    bottomTitle: "Why This Difference Matters",
    bottomText1: "Vyapar focuses on numbers and compliance. FoodChow focuses on restaurant speed, service, and operations.",
    bottomText2: "They are built for different purposes — and that difference shapes how they support your restaurant.",
  },


  sixth: {
    title: "How FoodChow Stands Out for Restaurant POS",
    features: [
      {
        title: "Restaurant-First POS",
        description: "Designed specifically for dine-in, takeaway, and kitchen workflows.",
        icon: "/f4.png",
      },
      {
        title: "Faster Billing During Rush",
        description: "Touchscreen interface helps staff generate bills quickly.",
        icon: "/f3.png",
      },
      {
        title: "Built-In Table & KOT",
        description: "Manage tables and kitchen orders without extra tools.",
        icon: "/f2.png",
      },
      {
        title: "Online Order Integration",
        description: "Combine POS and online ordering in one restaurant-focused system.",
        icon: "/f1.png",
      },
    ],
  },


  seventh: {
    title: "Where Vyapar Fits Better",

    features: [
      {
        title: "Strong Accounting Support",
        description: "Better suited for detailed accounting and expense tracking.",
        icon: "/s1.png",
      },
      {
        title: "Simple GST Billing",
        description: "Generate GST invoices quickly for small setups.",
        icon: "/s2.png",
      },
      {
        title: "Budget-Friendly Option",
        description: "Affordable for very small restaurants.",
        icon: "/s3.png",
      },
      {
        title: "Offline Functionality",
        description: "Works well without constant internet dependency.",
        icon: "/s4.png",
      },
    ],
  },

  eighth: {
    type: "textImage",
    bg: "#CFEBE9",

    title: "Restaurant Billing Software Is Not Just About Invoices",

    description: "The right restaurant POS system helps you:",

    points: `Generate GST bills quickly<br/>
Manage tables and KOT<br/>
Track inventory and ingredients<br/>
Reduce billing errors<br/>
Monitor daily sales<br/>
Handle dine-in and takeaway smoothly`,

    extra: [
      "If the POS does not match restaurant workflows, staff struggle. Orders slow down. Customers wait.",
      "Choosing the right billing system is a business decision, not just a software choice.",
    ],

    image: "/fd4.webp",
  },


  ninth: {
    type: "vyapar",

    features: [
      { name: "Designed for Restaurants", foodchow: true, vyapar: false },
      { name: "Restaurant POS", foodchow: true, vyapar: false },
      { name: "Table Management", foodchow: true, vyapar: false },
      { name: "KOT (Kitchen Order Ticket)", foodchow: true, vyapar: false },
      { name: "Online Ordering", foodchow: true, vyapar: false },
      { name: "Inventory Management", foodchow: true, vyapar: true },
      { name: "GST Billing", foodchow: true, vyapar: true },
      { name: "Accounting Features", foodchow: false, vyapar: true },
      { name: "Multi-Outlet Support", foodchow: true, vyapar: false },
    ]
  },


  tenth: {
    title: "DETAILED ROLE COMPARISON",

    columns: 4,

    features: [
      {
        title: "Billing & POS",
        description: "FoodChow provides a complete restaurant POS system.Vyapar provides billing with accounting depth.",
        image: "/fd1.png",
      },
      {
        title: "Inventory Tracking",
        description: "FoodChow tracks ingredients and menu items.Vyapar tracks general stock.",
        image: "/t2.webp",
      },
      {
        title: "Online Ordering",
        description: "FoodChow supports digital growth and online integration.Vyapar does not focus on online order expansion.",
        image: "/t3.jpg",
      },
      {
        title: "GST & Accounting",
        description: "Vyapar has stronger accounting features.FoodChow provides GST billing but focuses more on operations.",
        image: "/fd2.png",
      },
    ],
  },


  eleventh: {
    title: "Pros and Considerations of FoodChow & Vyapar",

    prosTitle: "FoodChow Pros",

    pros: [
      "Built specifically for restaurants",
      "Table & kitchen management",
      "Multi-outlet control",
      "Online ordering support"
    ],

    consTitle: "Considerations",

    cons: [
      "May include more features than tiny setups need",
      "Not designed as a full accounting suite"
    ]
  },


  twelve: {
    prosTitle: "Vyapar Pros",

    pros: [
      "Affordable",
      "Strong accounting",
      "Easy GST compliance",
      "Works offline"
    ],

    consTitle: "Considerations",

    cons: [
      "Not restaurant-specific",
      "No advanced table or KOT management",
      "Limited digital ordering support"
    ]
  },


  thirteen: {
    bg: "bg-[#d7e6e6]",

    title: "Final Thought : It Depends on Your Business Focus",

    intro1: "Designed specifically for restaurant workflows, order flow, and customer experience.",

    intro2: "Both tools are useful. But they are built differently.",

    highlight: "FoodChow → Restaurant billing & POS software built for food businesses.\nVyapar → Accounting-focused software with billing support.",

    leftTitle: "FoodChow priority is:",

    leftPoints: [
      "Restaurant operations",
      "Fast POS",
      "Table & kitchen management",
      "Multi-outlet growth",
      "Online order expansion"
    ],

    leftFooter: "FoodChow is generally more suitable",

    rightTitle: "Vyapar priority is:",

    rightPoints: [
      "Accounting",
      "GST compliance",
      "Basic billing",
      "Small setup"
    ],

    rightFooter: "Vyapar may be enough.",
    variant: ""
  },


  fourteen: {
    faqs: [
      {
        question: "Is FoodChow better than Vyapar for restaurants?",
        answer: "For restaurant-specific workflows, FoodChow is more specialized."
      },
      {
        question: "Can Vyapar handle restaurant POS operations?",
        answer: "It handles billing but lacks advanced table and KOT features."
      },
      {
        question: "Which software is more affordable?",
        answer: "Vyapar is usually more budget-friendly for small setups."
      },
      {
        question: "Does FoodChow support online ordering?",
        answer: "Yes, it integrates online ordering with POS."
      },
      {
        question: "Is Vyapar suitable for multi-outlet restaurants?",
        answer: "It is more suited for small, single-location businesses."
      },
      {
        question: "Is GST billing available in both?",
        answer: "Yes, both support GST billing."
      }
    ]
  },


  fifteen: {
    bg: "#d7e6e6",

    title: "Ready to Choose the Right Restaurant Software?",

    text: "Don’t settle for basic billing. If you want a system built for real restaurant operations — fast POS, smooth table handling, kitchen coordination, and online ordering — FoodChow is built for you.",

    footer: "Choose software that supports growth, not just transactions. Because the right POS doesn’t just manage bills — it runs your entire restaurant.",

    buttonText: "Book a Free Demo",
    buttonLink: "https://www.foodchow.com/free-demo"
  },
  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: []
  }
}
