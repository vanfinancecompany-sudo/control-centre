import type { IconName } from "./icons";

export type Shortcut = {
  title: string;
  description: string;
  envKey: string;
  fallback?: string;
  icon: IconName;
};

export type ShortcutSection = {
  title: string;
  description: string;
  cards: Shortcut[];
};

const env = import.meta.env;

export const urls = {
  mainCrm: env.VITE_MAIN_CRM_URL || "https://crm-roan-rho.vercel.app",
  marketingCrm:
    env.VITE_MARKETING_CRM_URL || "https://marketing-crm-six.vercel.app",
  workDocumentsHub:
    env.VITE_WORK_DOCUMENTS_HUB_URL || "https://work-documents-hub.vercel.app",
  imageSuite: env.VITE_IMAGE_SUITE_URL || "https://vehicle-image-suite.vercel.app",
  controlCentre:
    env.VITE_CONTROL_CENTRE_URL || "https://control-centre-navy.vercel.app",
};

function joinUrl(base: string, path = "") {
  const cleanBase = base.trim().replace(/\/+$/, "");
  if (!cleanBase) return "";
  if (!path) return cleanBase;
  return `${cleanBase}${path.startsWith("/") || path.startsWith("#") ? path : `/${path}`}`;
}

export const sections: ShortcutSection[] = [
  {
    title: "Core Systems",
    description: "Daily operating systems and primary workspaces.",
    cards: [
      {
        title: "Main CRM",
        description: "Customer pipeline, applications, and account work.",
        envKey: "VITE_MAIN_CRM_URL",
        fallback: urls.mainCrm,
        icon: "user",
      },
      {
        title: "Marketing CRM",
        description: "Campaigns, creative workflows, and publishing tools.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: urls.marketingCrm,
        icon: "spark",
      },
      {
        title: "Work Documents Hub",
        description: "Customer files, documents, templates, and storage.",
        envKey: "VITE_WORK_DOCUMENTS_HUB_URL",
        fallback: urls.workDocumentsHub,
        icon: "folder",
      },
      {
        title: "Image Suite",
        description: "Image tools and visual asset preparation.",
        envKey: "VITE_IMAGE_SUITE_URL",
        fallback: urls.imageSuite,
        icon: "image",
      },
    ],
  },
  {
    title: "Marketing Tools",
    description: "Current shortcuts from the live Marketing CRM navigation.",
    cards: [
      {
        title: "Content Operations",
        description: "Daily marketing targets, completion tracking, and automation status.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: urls.marketingCrm,
        icon: "board",
      },
      {
        title: "Marketing Dashboard",
        description: "Marketing performance dashboard and operational overview.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/marketing-dashboard/"),
        icon: "grid",
      },
      {
        title: "Website Analytics",
        description: "Website traffic, visitor activity, and conversion analytics.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/website-analytics/"),
        icon: "chart",
      },
      {
        title: "Stock",
        description: "Vehicle stock views and marketing stock actions.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/stock"),
        icon: "van",
      },
      {
        title: "Customer Database",
        description: "Marketing customer records, audiences, and contact activity.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/customer-database"),
        icon: "user",
      },
      {
        title: "Marketing Centre",
        description: "Campaign planning, channel tools, and marketing controls.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/marketing-centre"),
        icon: "target",
      },
      {
        title: "Knowledge Hub",
        description: "SEO knowledge articles, content coverage, and publishing.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/knowledge-hub"),
        icon: "book",
      },
      {
        title: "Content Factory",
        description: "Create and manage reusable marketing content.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/content-factory"),
        icon: "note",
      },
      {
        title: "AI Control Centre",
        description: "AI system controls, health, and operational tooling.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/ai-control-centre/"),
        icon: "spark",
      },
      {
        title: "Knowledge Opportunities",
        description: "Find content and knowledge gaps worth building next.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/ai-knowledge-opportunities"),
        icon: "search",
      },
      {
        title: "Suppression Centre",
        description: "Manage suppressed contacts and marketing exclusions.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/suppression-centre/"),
        icon: "lock",
      },
      {
        title: "Email Templates",
        description: "Build and manage reusable marketing email templates.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/email-templates/"),
        icon: "mail",
      },
      {
        title: "Campaigns",
        description: "Create, send, and monitor marketing campaigns.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/campaigns/"),
        icon: "chat",
      },
      {
        title: "DealerKit Stock Watch",
        description: "Monitor DealerKit stock, feed health, and stock changes.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/vansco-stock-watch"),
        icon: "box",
      },
      {
        title: "YouTube Generator",
        description: "Create and manage YouTube vehicle video content.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/youtube-generator"),
        icon: "play",
      },
      {
        title: "Daily Reels",
        description: "Daily automated Reel production and publishing status.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/daily-reels/"),
        icon: "play",
      },
      {
        title: "Creative Library",
        description: "Reusable creative, captions, and campaign assets.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/creative-library"),
        icon: "image",
      },
    ],
  },
  {
    title: "Posting",
    description: "Current Marketing CRM publishing workflows by channel.",
    cards: [
      {
        title: "Van Finance Facebook",
        description: "Van Finance Facebook vehicle publishing workflow.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/van-finance-facebook"),
        icon: "globe",
      },
      {
        title: "Rent2Buy Facebook",
        description: "Rent2Buy Facebook vehicle publishing workflow.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/rent2buy-facebook"),
        icon: "globe",
      },
      {
        title: "Van Finance Marketplace",
        description: "Van Finance Facebook Marketplace listing workflow.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/van-finance-marketplace"),
        icon: "globe",
      },
      {
        title: "Rent2Buy Marketplace",
        description: "Rent2Buy Facebook Marketplace listing workflow.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/rent2buy-marketplace"),
        icon: "globe",
      },
      {
        title: "Van Finance Groups & Classifieds",
        description: "Van Finance Facebook groups and classifieds workflow.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/van-finance-groups"),
        icon: "globe",
      },
      {
        title: "Rent2Buy Facebook Groups",
        description: "Rent2Buy Facebook groups publishing workflow.",
        envKey: "VITE_MARKETING_CRM_URL",
        fallback: joinUrl(urls.marketingCrm, "/rent2buy-groups"),
        icon: "globe",
      },
    ],
  },
  {
    title: "Business Areas",
    description: "Quick entry points by business stream.",
    cards: [
      {
        title: "Van Finance",
        description: "Finance applications and customer work.",
        envKey: "VITE_MAIN_CRM_URL",
        fallback: urls.mainCrm,
        icon: "pound",
      },
      {
        title: "Rent2Buy",
        description: "Rent2Buy customers, cases, and handovers.",
        envKey: "VITE_MAIN_CRM_URL",
        fallback: urls.mainCrm,
        icon: "van",
      },
    ],
  },
  {
    title: "Files",
    description: "Document areas inside Work Documents Hub.",
    cards: [
      {
        title: "Work Documents Hub",
        description: "Open the full document storage workspace.",
        envKey: "VITE_WORK_DOCUMENTS_HUB_URL",
        fallback: urls.workDocumentsHub,
        icon: "folder",
      },
      {
        title: "Rent2Buy Customer Files",
        description: "Rent2Buy customer proof folders and uploads.",
        envKey: "VITE_WORK_DOCUMENTS_HUB_URL",
        fallback: joinUrl(urls.workDocumentsHub, "#rent2buy-customers"),
        icon: "folder",
      },
      {
        title: "Finance Customer Files",
        description: "Finance customer proof folders and uploads.",
        envKey: "VITE_WORK_DOCUMENTS_HUB_URL",
        fallback: joinUrl(urls.workDocumentsHub, "#finance-customers"),
        icon: "folder",
      },
      {
        title: "Rent2Buy Documents",
        description: "Reusable Rent2Buy forms and general documents.",
        envKey: "VITE_WORK_DOCUMENTS_HUB_URL",
        fallback: joinUrl(urls.workDocumentsHub, "#rent2buy-documents"),
        icon: "document",
      },
      {
        title: "Finance Documents",
        description: "Reusable Finance forms and general documents.",
        envKey: "VITE_WORK_DOCUMENTS_HUB_URL",
        fallback: joinUrl(urls.workDocumentsHub, "#finance-documents"),
        icon: "document",
      },
      {
        title: "Rent2Buy Email Templates",
        description: "Rent2Buy Outlook .eml template files.",
        envKey: "VITE_WORK_DOCUMENTS_HUB_URL",
        fallback: joinUrl(urls.workDocumentsHub, "#rent2buy-email-templates"),
        icon: "mail",
      },
      {
        title: "Finance Email Templates",
        description: "Finance Outlook .eml template files.",
        envKey: "VITE_WORK_DOCUMENTS_HUB_URL",
        fallback: joinUrl(urls.workDocumentsHub, "#finance-email-templates"),
        icon: "mail",
      },
      {
        title: "Miscellaneous Files",
        description: "One-off reference files and admin folders.",
        envKey: "VITE_WORK_DOCUMENTS_HUB_URL",
        fallback: joinUrl(urls.workDocumentsHub, "#misc-files"),
        icon: "clipboard",
      },
    ],
  },
];
