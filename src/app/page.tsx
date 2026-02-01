import { Header } from "@/components/Header";
import { FooterDark } from "@/components/Footer";
import { Plus, Paperclip, ArrowUp, Sparkles, Heart } from "lucide-react";
import Link from "next/link";

const templates = [
  {
    id: 1,
    title: "Ecommerce Store Website Template",
    description: "Premium design for webstore",
    image: "https://ext.same-assets.com/143046761/3973501762.jpeg",
    href: "/templates/ecommerce",
  },
  {
    id: 2,
    title: "Architect Portfolio Website Template",
    description: "Firm website & showcase",
    image: "https://ext.same-assets.com/143046761/1666093405.jpeg",
    href: "/templates/architect",
  },
  {
    id: 3,
    title: "Personal blog",
    description: "Muted, intimate design",
    image: "https://ext.same-assets.com/143046761/2357701982.jpeg",
    href: "/templates/blog",
  },
  {
    id: 4,
    title: "Fashion blog",
    description: "Minimal, playful design",
    image: "https://ext.same-assets.com/143046761/3510031442.jpeg",
    href: "/templates/fashion",
  },
  {
    id: 5,
    title: "Visual Landing Page Website Template",
    description: "Showcase your company",
    image: "https://ext.same-assets.com/143046761/1981459381.jpeg",
    href: "/templates/landing",
  },
  {
    id: 6,
    title: "Lifestyle Blog",
    description: "Sophisticated blog design",
    image: "https://ext.same-assets.com/143046761/566977010.jpeg",
    href: "/templates/lifestyle",
  },
  {
    id: 7,
    title: "Event Platform Website Template",
    description: "Find, register, create events",
    image: "https://ext.same-assets.com/143046761/2522081708.jpeg",
    href: "/templates/events",
  },
  {
    id: 8,
    title: "Personal portfolio",
    description: "Personal work showcase",
    image: "https://ext.same-assets.com/143046761/4166106693.jpeg",
    href: "/templates/portfolio",
  },
];

const apps = [
  {
    id: 1,
    name: "Iconstack",
    description: "50,000+ Free SVG Icons",
    likes: 765,
    image: "https://ext.same-assets.com/143046761/3801207836.png",
    icon: "https://ext.same-assets.com/143046761/3801207836.png",
  },
  {
    id: 2,
    name: "ExamAi",
    description: "Create, grade, and analyze your exams with AI.",
    likes: 658,
    image: "https://ext.same-assets.com/143046761/242841051.png",
    icon: "https://ext.same-assets.com/143046761/242841051.png",
  },
  {
    id: 3,
    name: "Attendflow",
    description: "Event marketing made simple",
    likes: 621,
    image: "https://ext.same-assets.com/143046761/2341531626.png",
    icon: "https://ext.same-assets.com/143046761/2341531626.png",
  },
  {
    id: 4,
    name: "creativable",
    description: "All-in-one CRM, AI Assistant, teams, learning",
    likes: 391,
    image: "https://ext.same-assets.com/143046761/1810460191.png",
    icon: "https://ext.same-assets.com/143046761/1810460191.png",
  },
  {
    id: 5,
    name: "Pilates Circle",
    description: "Move, full circle.",
    likes: 324,
    image: "https://ext.same-assets.com/143046761/3533899625.png",
    icon: "https://ext.same-assets.com/143046761/3533899625.png",
  },
  {
    id: 6,
    name: "Opux AI",
    description: "Every successful app starts here",
    likes: 320,
    image: "https://ext.same-assets.com/143046761/2244011992.png",
    icon: "https://ext.same-assets.com/143046761/2244011992.png",
  },
  {
    id: 7,
    name: "NeuroTunes AI",
    description: "Adaptive music streaming engine",
    likes: 264,
    image: "https://ext.same-assets.com/143046761/3703754007.png",
    icon: "https://ext.same-assets.com/143046761/3703754007.png",
  },
  {
    id: 8,
    name: "Createspace",
    description: "AI Media Made Simple",
    likes: 154,
    image: "https://ext.same-assets.com/143046761/3363467689.png",
    icon: "https://ext.same-assets.com/143046761/3363467689.png",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1e1e1f]">
      <Header variant="dark" />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center pt-16 grain-overlay">
        {/* Gradient Background */}
        <div className="absolute inset-0 gradient-hero-dark" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* New Badge */}
          <Link
            href="/a-smarter-lovable"
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors"
          >
            <span className="px-2 py-0.5 text-xs font-semibold bg-[#fa2c6d] text-white rounded-full">
              New
            </span>
            <span className="text-sm text-white/90">
              Introducing a smarter Lovable
            </span>
            <svg
              className="w-4 h-4 text-white/70"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Build something Lovable
          </h1>
          <p className="text-xl text-white/60 mb-12">
            Create apps and websites by chatting with AI
          </p>

          {/* Prompt Input */}
          <div className="w-full max-w-3xl mx-auto">
            <div className="bg-[#2a2a2b] rounded-2xl border border-white/10 p-4 shadow-2xl">
              <div className="flex items-start gap-3 mb-4">
                <input
                  type="text"
                  placeholder="Ask Lovable to create a landing page for m"
                  className="flex-1 bg-transparent text-white placeholder-white/40 outline-none text-lg"
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/60 hover:text-white">
                    <Plus className="w-5 h-5" />
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/60 hover:text-white text-sm">
                    <Paperclip className="w-4 h-4" />
                    Attach
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/60 hover:text-white text-sm">
                    <Sparkles className="w-4 h-4" />
                    Theme
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white/40">Plan</span>
                  <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/60 hover:text-white">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                    </svg>
                  </button>
                  <button className="p-3 rounded-full bg-white text-[#1e1e1f] hover:bg-white/90 transition-colors">
                    <ArrowUp className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section className="bg-[#f7f7ef] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#1e1e1f] mb-2">
                Discover templates
              </h2>
              <p className="text-[#97938e]">
                Start your next project with a template
              </p>
            </div>
            <Link
              href="/templates"
              className="flex items-center gap-2 text-[#1e1e1f] hover:text-[#1e1e1f]/70 transition-colors text-sm font-medium"
            >
              View all
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((template) => (
              <Link
                key={template.id}
                href={template.href}
                className="group block"
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-[#e5e5dd]">
                  <img
                    src={template.image}
                    alt={template.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-medium text-[#1e1e1f] truncate">
                  {template.title}
                </h3>
                <p className="text-sm text-[#97938e]">{template.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Apps Section */}
      <section className="bg-[#1e1e1f] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Discover apps
              </h2>
              <p className="text-white/60">Explore what others are building</p>
            </div>
            <Link
              href="/discover"
              className="flex items-center gap-2 text-white hover:text-white/70 transition-colors text-sm font-medium"
            >
              View all
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {apps.map((app) => (
              <div
                key={app.id}
                className="group bg-[#2a2a2b] rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className="aspect-video bg-gradient-to-br from-[#2a2a2b] to-[#3a3a3b] overflow-hidden">
                  <img
                    src={app.image}
                    alt={app.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/10">
                      <img
                        src={app.icon}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-white truncate">
                        {app.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1 text-white/50 text-sm">
                      <Heart className="w-4 h-4" />
                      {app.likes}
                    </div>
                  </div>
                  <p className="text-sm text-white/50 truncate">
                    {app.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterDark />
    </div>
  );
}
