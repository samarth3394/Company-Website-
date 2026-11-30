/** All editable site content. Anything unverified is null or marked draft. */
export const site = {
  name: "Bharti Nexus Technologies",
  url: "https://bhartinexus.in",
  tagline: "Engineering Intelligence. Building Tomorrow.",
  description:
    "An AI-driven technology company building intelligent software, enterprise AI solutions, scalable applications and next-generation digital products.",
  location: "Pune, Maharashtra, India",
  email: null as string | null, // add a verified address
  phone: null as string | null, // add a verified number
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

export const projects = [
  { title: "BREXAL", text: "AI-powered monitoring and incident management platform.", image: "/images/project-brexal.jpg" },
  { title: "CelluScan", text: "Digital pathology image analysis platform.", image: "/images/project-celluscan.jpg" },
  { title: "AI Document Intelligence", text: "Intelligent document processing and information retrieval system.", image: "/images/project-documents.jpg" },
];

// DRAFT principles, shown instead of testimonials. Edit and approve them.
export const principles = [
  { title: "Start with the problem", text: "We understand the real requirement before we choose the technology." },
  { title: "Build for reliability", text: "A system is only useful if people can depend on it after the demo." },
  { title: "Say what is true", text: "We are clear about what a solution can do, and what it cannot do yet." },
];

// Articles are not written yet, so there are no dates or links.
export const insights = [
  { category: "Generative AI", title: "The Future of Generative AI in Enterprise", image: "/images/insight-1.jpg" },
  { category: "AI Engineering", title: "Building Scalable RAG Systems", image: "/images/insight-2.jpg" },
  { category: "Engineering", title: "Engineering Reliable AI Applications", image: "/images/insight-3.jpg" },
];
