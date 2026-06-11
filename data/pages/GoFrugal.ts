import { PageData } from "@/types"

export const data: PageData = {
  slug: "goFrugal",

  // seo: {
  //   metaTitle: "FoodChow vs GoFrugal : Powerful Combination for Restaurant Growth",
  //   metaDescription: "Compare FoodChow and GoFrugal to find the best restaurant management solution for your business growth.",
  //   keywords: ["FoodChow", "GoFrugal", "restaurant software comparison", "restaurant management"],
  // },
  hero: {
    pageTitle: "Comparison",
    breadcrumbLabel: "FoodChow and GoFrugal : Powerful Combination for Restaurant Growth",
  },

  second: {
    title: "GoFrugal vs FoodChow POS – Complete POS Comparison for Restaurant Owners",
    description: `If you are comparing <a href="https://www.gofrugal.com" target="_blank" rel="noopener noreferrer" class="text-teal-600 hover:text-teal-800 underline">GoFrugal</a> VS <a href="https://foodchow.app" target="_blank" rel="noopener noreferrer" class="text-teal-600 hover:text-teal-800 underline">FoodChow POS,</a> this detailed guide will help you understand the difference clearly. We will compare features, pricing approach, pros and cons, and which system suits different types of restaurants.`,
    subtitle: "This guide is written specially for restaurant owners who want clarity without technical confusion.",
    image1: "/a7.jpg",
    image1Alt: "Foodchow system for restaurants",
    image2: "/a6.png",
    image2Alt: "Go frugal",
  },

  third: {
    title: "What Is FoodChow POS?",
    description: "FoodChow POS is built specifically for restaurants. It combines:",
    points: "• Restaurant POS\n• Online ordering system\n• Restaurant website\n• Commission-free ordering model",
    footer: "It focuses on helping restaurants increase direct orders and profit margins.",
    image: "/fdch.png",
    imageAlt: "Restaurant management challenges",
  },

  forth: {
    title: "What Is GoFrugal POS?",
    description: "GoFrugal is a POS solution used across retail and restaurant industries. It provides billing, inventory management, and reporting tools. It is commonly used by retail businesses and restaurants that need structured inventory control. Core Features of GoFrugal:",
    points: "• Restaurant billing system\n• POS inventory management\n• Stock tracking\n• Multi-store management\n• GST billing support\n• Reports & analytics\n• Desktop & cloud options",
    footer: "GoFrugal focuses heavily on backend stock control.",
    image: "/c2.webp",
    imageAlt: "Restaurant management challenges",
  },

  fifth: {
    title: "FoodChow POS vs GoFrugal POS Software",
    partnerLabel: "GoFrugal POS",
    features: [
      { name: "Restaurant Billing", foodchow: true, partner: true },
      { name: "POS Inventory Management", foodchow: true, partner: true },
      { name: "Online Ordering", foodchow: true, partner: false },
      { name: "Restaurant Website", foodchow: true, partner: false },
      { name: "Commission-Free Ordering", foodchow: true, partner: false },
      { name: "CRM & Loyalty", foodchow: true, partner: true },
      { name: "Multi-Outlet Support", foodchow: true, partner: true },
      { name: "Cloud-Based Option", foodchow: true, partner: true },
      { name: "Ease of Use", foodchow: true, partner: false },
      { name: "Designed for Restaurants", foodchow: true, partner: false },
    ],
  },

  sixth: {
    variant: "full-image",
    title: "FoodChow POS Benefits",
    features: [
      { title: "POS + Online Ordering Integration", description: "Billing and website orders work together automatically without manual syncing.", icon: "/y1.png" },
      { title: "Commission-Free Direct Orders", description: "Accept online orders through your own website without paying aggregator commissions.", icon: "/y2.png" },
      { title: "Restaurant-Focused Workflow", description: "Designed around table management, kitchen coordination, and real restaurant operations.", icon: "/y3.png" },
      { title: "Built-In Restaurant Website", description: "Includes branded website ordering without requiring third-party setup.", icon: "/y4.png" },
      { title: "Real-Time Inventory Sync", description: "Stock updates automatically with dine-in, takeaway, and online orders.", icon: "/y5.png" },
      { title: "CRM & Loyalty Tools", description: "Capture customer data and run repeat marketing campaigns easily.", icon: "/y6.png" },
      { title: "Multi-Outlet Management", description: "Manage multiple restaurant branches from one centralized dashboard.", icon: "/y8.png" },
      { title: "Growth-Oriented Reporting", description: "Track online vs offline revenue and identify profit-driving channels clearly.", icon: "/y9.png" },
    ],
  },

  seventh: {
    variant: "full-image",
    title: "GoFrugal POS Benefits",
    features: [
      { title: "Strong Inventory Tracking", description: "Handles complex stock structures with detailed item-level control.", icon: "/w1.jpeg" },
      { title: "Advanced Stock Management", description: "Supports businesses with high SKU volume and backend inventory requirements.", icon: "/w2.jpg" },
      { title: "Retail + Restaurant Compatibility", description: "Works for hybrid businesses operating both retail and food operations.", icon: "/w3.jpg" },
      { title: "Multi-Store Management", description: "Centralized control for businesses managing multiple outlets.", icon: "/w5.png" },
      { title: "GST-Compliant Billing", description: "Generates structured invoices aligned with Indian tax requirements.", icon: "/w4.png" },
      { title: "Detailed Reporting & Analytics", description: "Provides backend-focused sales, stock, and financial reports.", icon: "/w6.png" },
      { title: "Desktop & Cloud Options", description: "Available in both local and cloud-based deployment models.", icon: "/w8.png" },
      { title: "Structured Backend Operations", description: "Designed for businesses that prioritize control, tracking, and accounting discipline.", icon: "/w9.png" },
    ],
  },

  eighth: {
    type: "twoCards",
    title: "Final Thought : It Depends on Your Business Focus",
    subtitle: "Designed specifically for restaurant workflows, order flow, and customer experience.\nBoth tools are useful. But they are built differently.",
    secondTitle: "GoFrugal : Smooth billing + stock control → Both can work.\nFoodChow : Growth through online orders + reduced commission → FoodChow has clear advantages",
    features: [
      {
        title: "FoodChow priority is:",
        description: "FoodChow is generally more suitable",
        image: "You want POS + online ordering in one|You want commission-free direct orders|You run a cloud kitchen or QSR|You want a restaurant-focused system",
      },
      {
        title: "GoFrugal priority is:",
        description: "GoFrugal may be enough.",
        image: "Inventory complexity is high|You operate retail + restaurant|Backend stock control is top priority",
      },
    ],
  },

  eleventh: {
    bg: "bg-[#d7e6e6]",
    title: "Pros and Considerations of FoodChow & GoFrugal",
    prosTitle: "FoodChow Pros",
    consTitle: "Considerations",
    pros: [
      "Restaurant-first system",
      "Online ordering included",
      "Commission-free model",
      "Simple interface",
      "Growth-focused",
    ],
    cons: [
      "Not designed for retail",
      "Limited retail modules",
    ],
  },

  twelve: {
    bg: "bg-[#d7e6e6]",
    prosTitle: "GoFrugal Pros",
    consTitle: "Considerations",
    pros: [
      "Strong stock management",
      "Multi-industry support",
      "Structured backend",
    ],
    cons: [
      "Online ordering not core",
      "Less focused on restaurant growth",
    ],
  },

  fourteen: {
    faqs: [
      { question: "Which POS is better for small restaurants?", answer: "FoodChow is easier for small restaurants needing billing + online ordering." },
      { question: "Does FoodChow charge commission?", answer: "No, FoodChow follows a commission-free model for direct website orders." },
      { question: "Is GoFrugal suitable for multi-outlet restaurants?", answer: "Yes, it supports multi-store management." },
      { question: "Can FoodChow manage inventory?", answer: "Yes, it provides practical inventory tracking for restaurants." },
      { question: "Which POS is more affordable?", answer: "Depends on features needed. FoodChow may offer better value considering online ordering benefits." },
      { question: "Does FoodChow provide website support?", answer: "Yes, website + online ordering is included." },
      { question: "Is GoFrugal cloud-based?", answer: "Yes, cloud options are available." },
      { question: "Can I switch POS systems?", answer: "Yes, migration support depends on provider and setup." },
    ],
  },

  fifteen: {
    bg: "#d7e6e6",
    title: "Ready to Upgrade Your Restaurant POS?",
    intro: "If you are looking for a restaurant point of sale system that goes beyond billing and helps you grow direct online orders, FoodChow can be a practical choice.",
    text: "Book a demo today and see how FoodChow POS can simplify operations and improve margins.",
    points: [
      "Grow smarter.",
      "Keep more profit.",
      "Run your restaurant with confidence.",
    ],
    buttonText: "Book a Free Demo",
    buttonLink: "https://www.foodchow.com/free-demo",
  },
  
  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: []
  }
}