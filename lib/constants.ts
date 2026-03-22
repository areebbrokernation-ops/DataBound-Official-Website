export const COMPANY = {
  name: "DataBound",
  tagline: "AI that actually works for your business",
  description:
    "We build AI systems that help insurance brokerages work faster, answer smarter, and never miss a detail.",
  email: "hello@databound.ca",
  location: "Canada",
  founded: "2025",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
  {
    id: "chatbots",
    title: "AI Assistants",
    subtitle: "Custom-trained on your data",
    description:
      "Purpose-built AI that speaks your industry's language. Not a generic chatbot — a specialist that knows your policies, your carriers, your workflows.",
    icon: "BrainCircuit" as const,
    features: [
      "Trained on your proprietary documents",
      "Cites sources with every answer",
      "Learns from your team's corrections",
      "Integrates with existing tools",
    ],
  },
  {
    id: "automation",
    title: "Process Automation",
    subtitle: "Kill the busywork",
    description:
      "From document comparison to data extraction — we automate the repetitive tasks that eat your team's time so they can focus on what matters.",
    icon: "Workflow" as const,
    features: [
      "Document analysis & comparison",
      "Automated data extraction",
      "Workflow orchestration",
      "Custom integrations",
    ],
  },
  {
    id: "websites",
    title: "Web Applications",
    subtitle: "Fast, modern, built to last",
    description:
      "Production-grade web applications with real architecture behind them. Not a template — a system designed for your business.",
    icon: "Globe" as const,
    features: [
      "Modern React/Next.js stack",
      "Mobile-first responsive design",
      "Built for performance & SEO",
      "Admin dashboards & analytics",
    ],
  },
] as const;

export const PRODUCTS = [
  {
    id: "adam",
    name: "ADAM",
    tagline: "AI-Powered Underwriting Assistant",
    description:
      "Think ChatGPT, but for insurance. ADAM answers underwriting questions instantly, with citations from your carrier manuals and guidelines.",
    status: "live" as const,
    logo: "/adam-logo.svg",
    color: "#6366F1",
    href: "/products/adam",
    features: [
      "Instant underwriting answers",
      "Carrier-specific knowledge",
      "Source citations on every response",
      "Document upload & analysis",
      "Admin analytics dashboard",
      "Multi-brokerage support",
    ],
  },
  {
    id: "comet",
    name: "COMET",
    tagline: "Commercial Placement Intelligence",
    description:
      "Streamlined commercial insurance placement with AI-powered carrier matching and submission tracking.",
    status: "live" as const,
    logo: "/comet-logo.svg",
    color: "#E53935",
    href: "/products/comet",
    features: [
      "Carrier matching",
      "Submission tracking",
      "Quote comparison",
      "Broker workflow integration",
    ],
  },
  {
    id: "relate",
    name: "RELATE",
    tagline: "Renewal Policy Comparison",
    description:
      "Upload current and renewal policies side-by-side. RELATE highlights every change, gap, and improvement automatically.",
    status: "live" as const,
    logo: "/relate-logo.svg",
    color: "#0A85FF",
    href: "/products/relate",
    features: [
      "Side-by-side policy comparison",
      "Automatic change detection",
      "Coverage gap analysis",
      "Exportable reports",
    ],
  },
  {
    id: "arc",
    name: "ARC",
    tagline: "Coming Soon",
    description: "Our next product is in development. Stay tuned.",
    status: "coming_soon" as const,
    logo: "/arc-logo.svg",
    color: "#22c55e",
    href: "/products",
    features: [],
  },
] as const;

export const STATS = [
  { value: 1200, suffix: "+", label: "Queries Answered" },
  { value: 90, suffix: "+", label: "Brokers Using ADAM" },
  { value: 24, suffix: "/7", label: "Always Available" },
] as const;

export const ADAM_FEATURES = [
  {
    title: "Instant Answers",
    description: "Ask any underwriting question and get an accurate, cited response in seconds.",
    icon: "Zap" as const,
  },
  {
    title: "Carrier Intelligence",
    description: "Trained on carrier manuals, appetites, and guidelines specific to your book.",
    icon: "BookOpen" as const,
  },
  {
    title: "Source Citations",
    description: "Every answer links back to the exact page and document it came from.",
    icon: "FileCheck" as const,
  },
  {
    title: "Document Analysis",
    description: "Upload PDFs and get instant analysis, summaries, and Q&A on any document.",
    icon: "FileSearch" as const,
  },
  {
    title: "Admin Dashboard",
    description: "Track usage, popular questions, response quality, and team engagement.",
    icon: "BarChart3" as const,
  },
  {
    title: "Always Learning",
    description: "Continuously updated with new carriers, products, and industry changes.",
    icon: "RefreshCw" as const,
  },
] as const;
