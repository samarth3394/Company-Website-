/** All editable site content. Anything unverified is null or marked draft. */
export const site = {
  name: "Bharti Nexus Technologies",
  url: "https://bhartinexus.in",
  tagline: "Engineering Intelligence. Building Tomorrow.",
  description:
    "An AI-driven technology company building intelligent software, enterprise AI solutions, scalable applications and next-generation digital products.",
  location: "Pune, Maharashtra, India",
  email: "info@bhartinexus.in" as string | null,
  phones: ["+91 9511798326", "+91 9764685049"],
  socials: [] as { label: string; href: string }[],
};

export const nav = {
  main: [
    { label: "Home", href: "#home" },
    { label: "Our Services", href: "#services" },
    { label: "Our Solutions", href: "#solutions" },
    { label: "About Us", href: "#about" },
  ],
  side: [] as { label: string; href: string }[],
};

export const categories = ["Artificial Intelligence", "Generative AI", "Software Engineering", "Data & Cloud"];

// CONFIRM before launch: keep only technologies the company really uses.
export const technologies = ["Python", "PyTorch", "TensorFlow", "AWS", "Docker"];

export const services = [
  { title: "Artificial Intelligence", items: ["Machine Learning", "Deep Learning", "Computer Vision", "Natural Language Processing"] },
  { title: "Generative AI", items: ["LLM Applications", "Retrieval-Augmented Generation", "AI Agents", "Intelligent Automation"] },
  { title: "Software Engineering", items: ["Web Application Development", "Backend Engineering", "API Development", "Enterprise Software"] },
  { title: "Data & Cloud Engineering", items: ["Data Engineering", "Cloud Architecture", "MLOps", "Infrastructure Automation"] },
];

// Capability labels, not statistics. Add numbers only when they can be verified.
export const capabilities = [
  { title: "AI Solutions", text: "Machine learning, vision, language and generative AI systems." },
  { title: "Technology Integration", text: "Connecting models, APIs, data stores and cloud services." },
  { title: "Project Delivery", text: "From requirements through design, development and deployment." },
  { title: "Engineering Capabilities", text: "Software, backend, data, cloud and MLOps engineering." },
];

// Draft descriptions: confirm each matches what you offer.
export const solutions = [
  { title: "Enterprise AI Solutions", text: "AI systems designed around your organisation's data, workflows and requirements." },
  { title: "Intelligent Automation Systems", text: "Automation for repetitive, multi-step business processes, with people kept in control." },
  { title: "AI-Powered Document Intelligence", text: "Extract, organise and search information held in business documents." },
  { title: "Custom Software Platforms", text: "Web applications, APIs and internal platforms built for how your team works." },
  { title: "Data Intelligence Solutions", text: "Data pipelines and analysis that turn raw records into usable information." },
];

export const caseStudies = [
  {
    title: "BREXAL",
    tag: "Case Study · Production",
    text: "AI-powered monitoring and incident management platform.",
    problem: "Engineering teams struggled with noisy alerts and slow root-cause triage across distributed cloud services.",
    solution: "Built an automated anomaly detection and incident correlation engine that groups alerts and surfaces likely root causes in real time.",
    stack: ["Python", "PyTorch", "FastAPI", "AWS"],
    image: "/images/project-brexal.jpg",
  },
];

export const products = [
  {
    title: "AI Desktop Environment",
    status: "In Development",
    text: "An intelligent workspace layer that brings context-aware AI agents, local automation, and unified command execution directly to the desktop.",
    image: "/images/product-ai-desktop.jpg",
  },
  {
    title: "Bharti AI Business Tool",
    status: "In Development",
    text: "An integrated business operations suite combining AI workflow automation, document intelligence, and decision analytics for growing teams.",
    image: "/images/product-bharti-business.jpg",
  },
];

// SAMPLE testimonials for layout/design preview — replace with verified client quotes before launch.
export const testimonials = [
  {
    quote: "Bharti Nexus Technologies helped us move from fragmented monitoring alerts to an intelligent incident platform our SRE team relies on daily.",
    author: "Aarav Deshmukh",
    role: "VP of Engineering, FinEdge Systems",
  },
  {
    quote: "Their engineering discipline stands out. They understood our operational constraints first and delivered a reliable AI workflow without unnecessary complexity.",
    author: "Meera Kulkarni",
    role: "Head of Operations, MedCore Diagnostics",
  },
  {
    quote: "From architecture to deployment, the team communicated clearly and shipped production-grade software on schedule.",
    author: "Rohan Joshi",
    role: "CTO, Verve Logistics",
  },
];

// Articles are not written yet, so there are no dates or links.
export const insights = [
  { category: "Generative AI", title: "The Future of Generative AI in Enterprise", image: "/images/insight-1.jpg" },
  { category: "AI Engineering", title: "Building Scalable RAG Systems", image: "/images/insight-2.jpg" },
  { category: "Engineering", title: "Engineering Reliable AI Applications", image: "/images/insight-3.jpg" },
];
