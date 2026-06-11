import { PageData } from "@/types"

export const data: PageData = {
  slug: "posist",

  // seo: {
  //   metaTitle: "FoodChow vs POSist : Powerful Combination for Restaurant Growth",
  //   metaDescription: "Compare FoodChow and POSist to find the best restaurant management solution for your business growth.",
  //   keywords: ["FoodChow", "POSist", "restaurant software comparison", "restaurant management"],
  // },
  hero: {
    pageTitle: "Comparison",
    breadcrumbLabel: "FoodChow and POSist : Powerful Combination for Restaurant Growth",
  },

  second: {
    title: "FoodChow and POSist: Powerful Combination",
    subtitle: "for Accelerate Restaurant Growth with a Unified POS and Online Ordering Engine",
    description: "Combine operational control with revenue-driving automation in one connected ecosystem. Restaurants today struggle with disconnected POS systems, online ordering gaps, and underperforming marketing tools. When FoodChow works alongside POSist, you unlock centralized data, smarter campaigns, and measurable revenue growth across every outlet.",
    extra: "You gain visibility.\nYou reduce manual work.\nYou grow faster.",
    image1: "/first computer.png",
    image1Alt: "Foodchow system for restaurants",
    image2: "/h1.png",
    image2Alt: "POSist",
    crossIcon: true,
  },


  third: {
    title: "The Challenge: Disconnected Restaurant Systems Limit Growth",
    description: "Modern restaurants operate across multiple channels — dine-in, takeaway, delivery, and direct online orders. But most technology stacks are fragmented. POS systems manage billing. Online ordering platforms operate separately. Marketing tools work in isolation. Traditional standalone solutions were built to solve single operational problems, not to create unified growth. They generate data but they don't turn it into revenue driving insight. The cost of inaction is significant:",
    points: "❌ Incomplete customer data\n❌ Low repeat visit rates\n❌ Manual campaign execution\n❌ Poor ROI visibility\n❌ High staff workload\n❌ Limited multi-location reporting",
    footer: "Without integration, growth becomes reactive instead of strategic.",
    image: "/forth.webp",
    imageAlt: "Restaurant management challenges",
  },

  forth: {
    title: "The Real Challenge: Fragmented Systems vs Unified Growth",
    description: "Without Unified Restaurant Platform vs With FoodChow + POSist",
    points: "• Sales and customer data stored separately\n• Manual marketing execution\n• Limited repeat customer tracking\n• Static reporting\n• High operational workload\n• Slow promotion launches\n• Poor multi-outlet visibility\n• Revenue decisions based on assumptions",
    bestForTitle: "With FoodChow + POSist",
    bestForPoints: "• Centralized sales + customer insights\n• Automated campaigns triggered by POS data\n• Built-in CRM and loyalty tracking\n• Real-time performance dashboards\n• Automated data synchronization\n• Instant campaign activation\n• Consolidated multi-location reporting\n• Data-driven revenue optimization",
    footer: "Unified systems remove friction and unlock consistent growth.",
    image: "/forth.webp",
    imageAlt: "Restaurant management challenges",
  },


  fifth: {
    bg: "#ffffff",
    title: "Feature Comparison: Why FoodChow + POSist Work Better Together",
    subtitle: "Standalone tools function independently. Together, they create strategic leverage.",
    description: "POSist manages your restaurant. FoodChow brings you more customers.",
    secondTitle: "FoodChow vs POSist: Feature Comparison",
    partnerLabel: "POSist",
    features: [
      { name: "Restaurant Billing Software", foodchow: true, partner: false, together: true },
      { name: "Online Food Ordering System", foodchow: false, partner: false, together: true },
      { name: "Customer CRM", foodchow: false, partner: true, together: true },
      { name: "Loyalty Program", foodchow: false, partner: true, together: true },
      { name: "Campaign Automation", foodchow: false, partner: true, together: true },
      { name: "Multi-Outlet Reporting", foodchow: true, partner: false, together: true },
      { name: "Inventory Tracking", foodchow: true, partner: false, together: true },
      { name: "Customer Segmentation", foodchow: false, partner: true, together: true },
      { name: "WhatsApp & SMS Campaigns", foodchow: false, partner: true, together: true },
      { name: "Analytics Dashboard", foodchow: false, partner: true, together: true },
    ],
  },

  sixth: {
    title: "How FoodChow + POSist Powers Restaurant Growth",
    buttonText: "Add FoodChow to Your POS Today",
    features: [
      { title: "Data Collection", description: "Every bill, online order, and customer interaction flows into a centralized system. POS transactions sync automatically with customer profiles.", icon: "/f4.png" },
      { title: "Customer Insights", description: "Transaction data transforms into clear customer segments. Identify high-value customers, repeat buyers, and inactive guests. Insights replace guesswork.", icon: "/f3.png" },
      { title: "Automated Campaigns", description: "Launch SMS, WhatsApp, and email campaigns triggered by behavior. Send birthday offers, reactivation discounts, and loyalty rewards automatically. Marketing becomes proactive.", icon: "/f2.png" },
      { title: "Revenue Optimization", description: "Track promotion performance directly from POS sales data. Optimize pricing, upselling, and campaigns based on measurable ROI. Decisions become data-backed.", icon: "/f1.png" },
    ],
  },

  seventh: {
    variant: "textImage",
    logo: "/bd2.png",
    title: "Built for Seamless Integration",
    description: "FoodChow and POSist integrate across your restaurant ecosystem. Supported integrations include:",
    footer: "Integration matters because growth depends on connected data. When systems communicate automatically, teams focus on serving customers not managing tools.",
    features: [
      { title: "Payment Gateways", description: "Seamless payment processing integrated directly with your POS system.", icon: "/bd2.png" },
      { title: "QR Code Ordering", description: "Let customers order from their table using QR codes without staff intervention.", icon: "/bd2.png" },
      { title: "Delivery Management", description: "Connect with delivery management platforms for smooth order dispatch.", icon: "/bd2.png" },
      { title: "WhatsApp Business API", description: "Send automated order updates and campaigns via WhatsApp directly.", icon: "/bd2.png" },
      { title: "SMS Gateways", description: "Reach customers instantly with SMS promotions and order notifications.", icon: "/bd2.png" },
      { title: "Accounting Software", description: "Sync sales data automatically with your accounting tools.", icon: "/bd2.png" },
      { title: "Delivery Aggregators", description: "Integrate with Zomato, Swiggy, and other third-party delivery platforms.", icon: "/bd2.png" },
      { title: "Cloud Kitchen Infrastructure", description: "Built to support cloud kitchen operations with centralized order management.", icon: "/bd2.png" },
    ],
  },


  ninth: {
    type: "posist",
    features: [
      { title: "Unified Restaurant POS", description: "Fast billing, order tracking, and real-time updates. Reduced errors and improved checkout speed.", image: "/g1.png" },
      { title: "Integrated Online Ordering", description: "Direct ordering system synced with POS. Higher margins and consistent order accuracy.", image: "/g2.png" },
      { title: "Centralized CRM", description: "Customer profiles built from real transaction history. Higher repeat visit rates.", image: "/g3.png" },
      { title: "Automated Marketing Workflows", description: "Behavior-based email, SMS, and WhatsApp campaigns. Increased engagement and conversions.", image: "/g4.png" },
      { title: "Loyalty & Rewards Engine", description: "Points, cashback, and targeted incentives. Stronger retention and higher lifetime value.", image: "/g5.png" },
      { title: "Multi-Location Reporting", description: "Single dashboard for all outlets. Faster strategic decisions.", image: "/g6.png" },
      { title: "Inventory Optimization", description: "Sales-linked stock tracking. Reduced wastage and better planning.", image: "/g2.png" },
      { title: "Advanced Analytics", description: "Real-time revenue and performance reports. Clear growth strategy.", image: "/g1.png" },
    ],
  },


  eleventh: {
    title: "Pros & Considerations of Integration",
    prosTitle: "Benefits of Unified Platform",
    consTitle: "Limitations of Disconnected Tools",
    pros: [
      "Centralized data visibility",
      "Automated marketing campaigns",
      "Higher repeat customer rates",
      "Improved operational efficiency",
      "Stronger ROI tracking",
      "Reduced manual processes",
      "Scalable for multi-location brands",
      "Better revenue predictability",
    ],
    cons: [
      "Data silos",
      "Manual exports and reports",
      "Limited personalization",
      "Slower campaign execution",
      "Higher operational workload",
      "Inconsistent customer insights",
      "Poor long-term scalability",
      "Reduced marketing ROI visibility",
    ],
  },


  thirteen: {
    variant: "imageCards",
    title: "Real-World Applications",
    highlight: "",
    leftTitle: "Revenue Growth Opportunities",
    leftPoints: [
      "Increasing Repeat Visits",
      "Reducing Customer Churn",
      "Boosting Average Order Value",
      "Improving Email ROI",
      "Launching Promotions Quickly",
      "Managing Multi-Location Reporting",
    ],
    leftFooter: "Trigger automated offers and track performance directly from POS data.",
    rightTitle: "Operational Impact",
    rightPoints: [
      "Higher visit frequency without increasing ad spend",
      "Recover lost revenue efficiently",
      "Track direct impact through POS sales reports",
      "Send relevant campaigns that convert at higher rates",
      "Monitor performance in real time",
      "Optimize operations across regions",
    ],
    rightFooter: "Connected systems turn data into measurable business outcomes.",
    images: ["/da1.webp", "/da2.png", "/da3.jpg", "/da4.jpg", "/da5.avif", "/da6.webp"],
  },


  fourteen: {
    faqs: [
      { question: "What is the main benefit of using FoodChow and POSist together?", answer: "They create a unified platform that connects billing, customer data, online ordering, and marketing to drive measurable restaurant growth." },
      { question: "How does integration improve restaurant marketing performance?", answer: "It enables automated, behavior-based campaigns triggered directly from POS transaction data." },
      { question: "Can FoodChow + POSist help increase repeat customers?", answer: "Yes, it uses centralized customer data and loyalty tracking to boost repeat visits and retention." },
      { question: "How does the unified platform support multi-location restaurants?", answer: "It provides a single dashboard to monitor and compare performance across all outlets." },
      { question: "Why are standalone POS or marketing tools less effective?", answer: "Because they operate separately, causing data silos, manual processes, and limited revenue insights." },
    ],
  },

  fifteen: {
    bg: "#d7e6e6",
    title: "Ready to Transform Your Restaurant Growth?",
    intro: "Growth today requires more than a standalone POS or a separate marketing tool. It requires a connected ecosystem that turns transactions into long-term revenue.",
    text: "FoodChow and POSist together create a powerful restaurant management and online ordering engine designed for automation, efficiency, and measurable ROI.",
    footer: "Stop managing fragmented systems. Start building unified growth.",
    buttonText: "Schedule Your Free Demo",
    buttonLink: "https://www.foodchow.com/free-demo",
  },
  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: []
  }
}