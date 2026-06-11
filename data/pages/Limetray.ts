import { PageData } from "@/types"

export const data: PageData = {
  slug: "limetray",


  // seo: {
  //   metaTitle: "FoodChow vs Limetray: Which Is Better for Restaurant POS?",
  //   metaDescription: "Compare FoodChow and Limetray to find the best restaurant POS and online ordering software.",
  //   keywords: ["foodchow limetray", "foodchow vs limetray", "restaurant pos india"],
  // },
  hero: {
    pageTitle: "Comparison",
    breadcrumbLabel: "FoodChow and Limetray : Powerful Combination for Restaurant Growth",
  },

  second: {
    title: "FoodChow vs Limetray: Which Restaurant Growth Platform Is Right for You in 2026?",
    description: `Many restaurant owners compare <a href="https://www.foodchow.com/" target="_blank" rel="noopener noreferrer" class="text-teal-600 hover:text-teal-800 underline">FoodChow</a> VS <a href="https://limetray.com/" target="_blank" rel="noopener noreferrer" class="text-teal-600 hover:text-teal-800 underline">LimeTray</a> when selecting a restaurant technology partner. Both are well-known in India. Both serve the F&B industry. But they are built with different core priorities.<br/><br/>The real question is:<br/><br/>Do you need an operations first restaurant POS system that controls billing, tables, and kitchen flow or a marketing-first growth platform focused on customer engagement and automation? Let's break it down clearly and professionally so you can choose the right platform for your restaurant in 2026.`,
    image1: "/td1.webp",
    image1Alt: "FoodChow system for restaurants",
    image2: "/td.png",
    image2Alt: "Lime Tray",
  },


  third: {
    title: "What Is FoodChow ?",
    description: "FoodChow: Restaurant-Focused POS & Ordering Platform\nFoodChow is built specifically for restaurants, cafés, QSRs, and cloud kitchens.\nIt provides:",
    points: "• Full restaurant POS system\n• GST billing\n• Table & KOT management\n• Inventory tracking (food-focused)\n• Online ordering integration\n• CRM & loyalty tools\n• Multi-outlet control\n• Reports & analytics",
    footer: "FoodChow focuses on restaurant operations first. It is designed around real restaurant workflows.",
    image: "/td4.png",
    imageAlt: "Restaurant management challenges",
  },


  forth: {
    title: "What Is Limetray ?",
    description: "Limetray: Marketing & Customer Engagement Platform for Restaurants.\nLimetray is a restaurant-focused marketing and online growth platform.\nIt offers:",
    points: "• Online ordering enablement\n• Customer database & CRM\n• WhatsApp, SMS & email campaigns\n• Loyalty & rewards programs\n• Customer segmentation\n• Campaign automation\n• Marketing analytics",
    footer: "It is strong in digital marketing and customer engagement. However, it is not primarily a full-depth restaurant POS system. It typically integrates with external POS systems for billing operations.",
    image: "/td3.png",
    imageAlt: "Restaurant management challenges",
  },

  fifth: {
    variant: "cards",
    title: "CORE DIFFERENCE IN APPROACH Restaurant Operations Platform vs Marketing Growth Platform",
    leftCard: {
      title: "FoodChow: Restaurant Operations & Growth Layer",
      description: "Designed specifically for restaurant workflows, order flow, and customer experience.",
      points: [
        "Full POS & Billing System",
        "Table Management & KOT System",
        "Kitchen Coordination & Order Flow",
        "Integrated Online Ordering",
        "CRM Linked with POS Data",
        "Multi-Outlet Reporting",
      ],
      footer: "FoodChow focuses on operational efficiency first, then adds growth tools.",
    },
    rightCard: {
      title: "Limetray: Marketing & Engagement Layer",
      description: "Built primarily for driving customer acquisition and retention.",
      points: [
        "WhatsApp & SMS Campaigns",
        "Automated Marketing Workflows",
        "Customer Segmentation",
        "Loyalty & Reactivation Campaigns",
        "Campaign Performance Analytics",
      ],
      footer: "Limetray focuses on growing repeat business and improving marketing ROI.",
    },
    bottomTitle: "Why This Difference Matters",
    bottomText1: "Limetray focuses on marketing performance and customer engagement. FoodChow focuses on daily restaurant operations, order flow, and revenue control.",
    bottomText2: "They are built for different priorities — and that difference shapes how they support your restaurant.",
  },


  sixth: {
    bg: "#ffffff",
    title: "How FoodChow Stands Out",
    features: [
      { title: "Restaurant-First POS", description: "Built specifically for dine-in, takeaway, and kitchen workflows.", icon: "/f4.png" },
      { title: "Built-In Table & KOT System", description: "Manage tables and kitchen orders without third-party tools.", icon: "/f3.png" },
      { title: "Integrated Online Ordering", description: "Sync direct online orders with POS in real time.", icon: "/f2.png" },
      { title: "Operational Reporting Dashboard", description: "Track sales, staff performance, and inventory from one system.", icon: "/f1.png" },
    ],
  },


  seventh: {
    title: "Where Limetray Stands Strong",
    features: [
      { title: "Advanced Marketing Automation", description: "Run automated WhatsApp, SMS, and email campaigns.", icon: "/td5.png" },
      { title: "Customer Segmentation", description: "Target customers based on behavior and order history.", icon: "/td6.png" },
      { title: "Loyalty & Rewards Programs", description: "Increase repeat visits with structured reward systems.", icon: "/td7.png" },
      { title: "Marketing ROI Tracking", description: "Measure campaign performance with analytics tools.", icon: "/td8.png" },
    ],
  },


  eighth: {
    type: "comparison",
    title: "FoodChow vs Limetray POS Software",
    partnerLabel: "Limetray",
    features: [
      { title: "Designed for Restaurants", description: "", image: "", foodchow: true, partner: true },
      { title: "Full Restaurant POS", description: "", image: "", foodchow: true, partner: false },
      { title: "Table Management", description: "", image: "", foodchow: true, partner: false },
      { title: "KOT (Kitchen Order Ticket)", description: "", image: "", foodchow: true, partner: false },
      { title: "Online Ordering", description: "", image: "", foodchow: true, partner: true },
      { title: "CRM", description: "", image: "", foodchow: true, partner: true },
      { title: "Loyalty Programs", description: "", image: "", foodchow: true, partner: true },
      { title: "Marketing Automation", description: "", image: "", foodchow: false, partner: true },
      { title: "WhatsApp / SMS Campaigns", description: "", image: "", foodchow: true, partner: true },
      { title: "Inventory Management", description: "", image: "", foodchow: true, partner: false },
      { title: "Multi-Outlet Support", description: "", image: "", foodchow: true, partner: true },
      { title: "Revenue Reporting", description: "", image: "", foodchow: false, partner: true },
    ],
  },

  ninth: {
    type: "limetray",
    features: [
      { title: "Complete Restaurant POS System", description: "Fast GST billing, table management, and kitchen coordination built directly into the platform.", image: "/fr.png" },
      { title: "Smart Inventory Tracking", description: "Ingredient-level inventory tracking with automatic stock deduction and low-stock alerts.", image: "/fr1.jpg" },
      { title: "Direct Online Ordering Integration", description: "Website and app ordering fully integrated with POS for real-time menu, pricing, and order synchronization.", image: "/fr2.png" },
      { title: "Multi-Outlet Operations Management", description: "Centralized dashboard to manage sales, orders, inventory, and performance across multiple restaurant locations.", image: "/fr3.png" },
    ],
  },

  tenth: {
    bg: "#CFEBE9",
    title: "Limetray Key Features",
    columns: 4,
    features: [
      { title: "Direct Online Ordering", description: "Website and mobile app ordering system designed to increase direct customer orders and reduce marketplace dependency.", image: "/fr4.avif" },
      { title: "Restaurant Marketing Tools", description: "Campaign management for SMS, email, and customer engagement to drive repeat orders.", image: "/fr5.png" },
      { title: "Customer Data & CRM", description: "Centralized customer database that helps restaurants understand ordering behavior and run targeted promotions.", image: "/fr6.avif" },
      { title: "Multi-Outlet Marketing Dashboard", description: "Manage marketing campaigns, track order performance, and monitor multiple outlets from one dashboard.", image: "/fr8.avif" },
    ],
  },

  eleventh: {
    variant: "textImage",
    title: "WHY THE RIGHT PLATFORM MATTERS",
    description: "Restaurant Growth Software Is Not Just About Order In 2026, restaurant technology is no longer limited to billing. The right restaurant growth platform helps you:",
    points: "Manage billing and POS smoothly\nTrack customer behavior automatically\nSync online and offline orders\nRun WhatsApp, SMS, and email campaigns\nBuild loyalty programs\nMonitor outlet performance\nIncrease repeat customers",
    footer: "If your POS and marketing tools don't work together:\n\n Data stays scattered.\n Campaign results are unclear.\n Staff manually export reports.\n Revenue opportunities get missed.\n\nChoosing the right platform is not just a software decision it's a long-term growth strategy.",
    image: "/td2.webp",
    imageAlt: "Restaurant",
    prosTitle: "",
    consTitle: "",
    pros: [],
    cons: []
  },

  twelve: {
    title: "Pros and Considerations of FoodChow & Limetray",
    prosTitle: "FoodChow Pros",
    pros: [
      "Built specifically for restaurant workflows",
      "Full POS with table & KOT management",
      "Integrated online ordering",
      "Inventory tracking",
      "Multi-outlet operational control",
    ],
    consTitle: "Considerations",
    cons: [
      "Marketing automation not as advanced as Limetray",
      "May include more operational features than very small setups need",
    ],
  },

  thirteen: {
    variant: "proscons",
    title: "",
    highlight: "",
    leftTitle: "Limetray Pros",
    leftPoints: [
      "Strong marketing automation",
      "Customer segmentation & targeting",
      "WhatsApp & SMS campaign depth",
      "Loyalty engagement tools",
      "Campaign ROI analytics",
    ],
    leftFooter: "",
    rightTitle: "Considerations",
    rightPoints: [
      "Not a full restaurant POS replacement",
      "Limited table & KOT management",
      "Relies on POS integrations for billing",
    ],
    rightFooter: "",
    prosTitle: "Limetray Pros",
    pros: [
      "Strong marketing automation",
      "Customer segmentation & targeting",
      "WhatsApp & SMS campaign depth",
      "Loyalty engagement tools",
      "Campaign ROI analytics",
    ],
    consTitle: "Considerations",
    cons: [
      "Not a full restaurant POS replacement",
      "Limited table & KOT management",
      "Relies on POS integrations for billing",
    ],
  },


  fourteen: {
    faqs: [
      { question: "Is FoodChow better than Limetray for restaurants?", answer: "For operational control and POS depth, FoodChow is stronger." },
      { question: "Can Limetray replace a restaurant POS system?", answer: "It focuses on marketing and usually integrates with POS systems rather than replacing them." },
      { question: "Which platform is better for marketing automation?", answer: "Limetray offers deeper campaign automation features." },
      { question: "Does FoodChow support online ordering?", answer: "Yes, it integrates online ordering directly with POS." },
      { question: "Which is better for multi-outlet restaurants?", answer: "FoodChow is stronger for operational reporting, while Limetray excels in centralized marketing campaigns." },
      { question: "Can both platforms be used together?", answer: "Yes, some restaurants use FoodChow for operations and Limetray for marketing, depending on their growth strategy." },
    ],
  },


  fifteen: {
    bg: "#d7e6e6",
    title: "Ready to Choose the Right Restaurant Growth Platform?",
    intro: "Don't choose based on features alone. Choose based on your restaurant's real bottleneck.",
    points: [
      "Strong operational control",
      "Smooth billing & kitchen flow",
      "Integrated ordering",
      "Centralized reporting",
    ],
    footer: "FoodChow is built for restaurant operations. Because the right platform doesn't just process orders It drives sustainable restaurant success in 2026.",
    buttonText: "Book a Free Demo",
    buttonLink: "https://www.foodchow.com/free-demo",
  },

  sixteen: {
    title: "Final Thought : It Depends on Your Business Focus",
    subtitle: "Best for Small Restaurants",
    description: "If marketing scale is priority → Limetray excels.\nIf operational complexity is high → FoodChow is stronger.",
    leftTitle: "If your primary focus is:",
    leftPoints: [
      "Running campaigns",
      "Reactivating customers",
      "Building loyalty",
    ],
    leftFooter: "Limetray may work well",
    rightTitle: "If your priority is:",
    rightPoints: [
      "Smooth billing",
      "Table management",
      "Kitchen coordination",
      "Inventory control",
    ],
    rightFooter: "FoodChow fits better.",
    footer: "Limetray provides centralized marketing campaign management.\nFoodChow provides centralized operational control across branches.",
  },
  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: []
  }
}