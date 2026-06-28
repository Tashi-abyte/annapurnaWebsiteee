import React from "react";
import { BarChart3, Zap, MessageSquare, Layers, Sparkles } from "lucide-react";

import demoPhoto from "../components/assets/demo_photo.png";
import salesDemoPhoto from "../components/assets/sales_demo_photo.png";

export interface ProductFeature {
  title: string;
  badge?: string;
  description: string;
  icon: React.ReactNode;
}

export interface Product {
  id: string;
  title: string;
  tagline: string;
  overview: string;
  demoImage: string;
  salesImage?: string;
  isNewRelease: boolean;
  demoUrl: string;
  features: ProductFeature[];
}

export const productsData: Product[] = [
  {
    id: "brandmetrics-pro",
    title: "BrandMetrics Pro",
    tagline:
      "A next-generation, AI-powered product reputation and sales optimization dashboard that aggregates consumer sentiment into actionable ROI strategies.",
    overview:
      "Designed intentionally for global brands, BrandMetrics Pro serves as a comprehensive command center for high-stakes consumer relations and strategic marketing engagement. The platform leverages Google Gemini's advanced real-time intelligence to deliver robust features.",
    demoImage: demoPhoto,
    salesImage: salesDemoPhoto,
    isNewRelease: true,
    demoUrl: "dashboard.brandmetrics.pro",
    features: [
      {
        title: "Market Sentience & Analytics",
        description:
          "Ascertain real-time brand health, market reach, and localized consumer sentiment across predefined sales regions, drilling down to specific market channels and demographics.",
        icon: <BarChart3 size={24} />,
      },
      {
        title: "Sales Optimizer",
        badge: "Premium Feature",
        description:
          "An automated, predictive engine that diagnoses current market gaps and formulates tactical campaigns—like hyper-targeted ads or flash sales—to directly boost revenue conversion in underperforming markets.",
        icon: <Zap size={24} />,
      },
      {
        title: "Creative Forge & Engagement",
        description:
          "Generate authentic, multi-lingual social media marketing copy effortlessly. Simulate strategic audience engagements—whether resolving complaints, fielding queries, or endorsing fan content—across platforms based on AI-backed recommendations.",
        icon: <Sparkles size={24} />,
      },
      {
        title: "Comprehensive Operations",
        description:
          "A centralized toolkit featuring cross-platform content scheduling, resilient localized language toggles (e.g. Nepali), and strict Role-Based Access Controls (RBAC) designed specifically for geographically distributed management teams.",
        icon: <Layers size={24} />,
      },
    ],
  },
];
