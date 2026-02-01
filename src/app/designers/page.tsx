import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const features = [
  {
    title: "Interactive prototypes",
    description: "Create prototypes with real data and interactions. Test with users, not just stakeholders looking at static screens.",
  },
  {
    title: "From Figma to functional",
    description: "Turn static designs into working apps. Skip the dev handoff and bring your designs to life yourself.",
  },
  {
    title: "SaaS products",
    description: "Launch your own B2B or B2C product with real auth, databases, and billing. From side project to SaaS in days.",
  },
  {
    title: "Design experiments",
    description: "Test concepts fast. Build multiple versions, experiment with interactions, and validate ideas before committing.",
  },
  {
    title: "Internal tools & dashboards",
    description: "Build admin panels, analytics dashboards, and workflow tools your team actually needs.",
  },
  {
    title: "Client deliverables",
    description: "Ship functional MVPs, not just mockups. Agencies and freelancers deliver products that clients can use immediately.",
  },
];

const faqs = [
  {
    question: "Will my Lovable apps match my design files?",
    answer: "You get full visual control with React and Tailwind to make Lovable apps match your design files exactly. Workspace Themes can be used to keep design standards consistent across projects.",
  },
  {
    question: "Can I hand off to developers later?",
    answer: "Yes, you can hand off to developers at any time. Code can sync to GitHub from day one, so developers can pull it, review it, and extend it whenever you're ready.",
  },
  {
    question: "What tech stack does Lovable use?",
    answer: "Lovables tech stack is built on React, Supabase and Tailwind CSS. These are modern, well-documented tools that any developer can work with.",
  },
  {
    question: "How is this different from Figma prototyping?",
    answer: "Figma prototyping creates clickable prototypes without backend functionality. Lovable differs as it creates a working code with databases, authentication, integrations and APIs. With Lovable you can ship real products to production, not just stakeholder demos.",
  },
  {
    question: "How is this different from Webflow or Framer?",
    answer: "Lovable differs from Webflow and Framer in that it builds full-stack apps with backends. Webflow and Framer build marketing sites only. Different tools for different jobs.",
  },
];

export default function DesignersPage() {
  return (
    <div className="min-h-screen bg-[#f7f7ef]">
      <Header variant="light" />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-16 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Dashed box - top left */}
          <div className="absolute top-32 left-8 w-48 h-24 border-2 border-dashed border-[#67a2e7]/40 rounded-lg" />

          {/* Color palette - left */}
          <div className="absolute top-[45%] left-8 border-2 border-dashed border-[#67a2e7]/40 rounded-lg p-4">
            <div className="grid grid-cols-2 gap-2">
              <div className="w-8 h-8 rounded-full bg-[#1e1e1f]" />
              <div className="w-8 h-8 rounded-full bg-[#f09ce4]" />
              <div className="w-8 h-8 rounded-full bg-[#fa2c6d]" />
              <div className="w-8 h-8 rounded-full bg-[#ecbe24]" />
            </div>
          </div>

          {/* Text A - right */}
          <div className="absolute top-[25%] right-4 text-[120px] font-bold text-[#67a2e7]/20 border-2 border-dashed border-[#67a2e7]/40 rounded-lg px-4">
            A
          </div>

          {/* Avatars - right */}
          <div className="absolute top-[40%] right-8 flex -space-x-4">
            <img
              src="https://ext.same-assets.com/143046761/1351658622.jpeg"
              alt=""
              className="w-16 h-16 rounded-full border-4 border-[#f7f7ef] object-cover"
            />
            <img
              src="https://ext.same-assets.com/143046761/1868823237.jpeg"
              alt=""
              className="w-16 h-16 rounded-full border-4 border-[#f7f7ef] object-cover"
            />
            <img
              src="https://ext.same-assets.com/143046761/98874662.png"
              alt=""
              className="w-16 h-16 rounded-full border-4 border-[#f7f7ef] object-cover"
            />
          </div>

          {/* Sidebar element - far left */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-48 bg-gradient-to-b from-[#fa2c6d] to-[#fa8c5b] rounded-r-full" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-[#1e1e1f]/70 mb-4">Lovable for designers</p>

          {/* Main Heading with decorative boxes */}
          <h1 className="text-5xl md:text-7xl font-bold text-[#1e1e1f] mb-6 tracking-tight leading-tight">
            Your{" "}
            <span className="relative inline-block">
              <span className="absolute inset-0 border-2 border-dashed border-[#67a2e7]/60 rounded-lg -m-2" />
              best work,
            </span>
            <br />
            in production
          </h1>

          <p className="text-xl text-[#1e1e1f]/60 mb-8">
            Bring your vision to life.
            <br />
            Create Lovable experiences.
          </p>

          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-6 py-3 bg-[#1e1e1f] text-white font-medium rounded-lg hover:bg-[#1e1e1f]/90 transition-colors"
          >
            Get started
          </Link>
        </div>
      </section>

      {/* From idea to production */}
      <section className="py-20 bg-[#eae9e1]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1e1e1f] mb-4 max-w-2xl">
            From idea to production-ready design
          </h2>
          <p className="text-lg text-[#1e1e1f]/60 max-w-xl mb-16">
            Translate your ideas directly into working prototypes. Test and iterate on designs with full visual control.
          </p>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Visual control */}
            <div className="bg-[#f7f7ef] rounded-2xl p-8">
              <h3 className="text-xl font-bold text-[#1e1e1f] mb-3">Visual control</h3>
              <p className="text-[#1e1e1f]/60 text-sm">
                Click, edit, and refine with direct control over every detail. Select one or multiple elements at once and polish them instantly: text, colors, spacing, and layout. Point-and-click editing, no code required, and production-ready from the start.
              </p>
            </div>

            {/* Design consistency */}
            <div className="bg-[#f7f7ef] rounded-2xl p-8">
              <h3 className="text-xl font-bold text-[#1e1e1f] mb-3">Design consistency</h3>
              <p className="text-[#1e1e1f]/60 text-sm">
                Set your design standards once, apply them everywhere. Define colors, typography, and spacing at the workspace level so every project stays on-brand automatically. Managing multiple brands? Create multiple themes and switch between them instantly.
              </p>
            </div>

            {/* Image generation */}
            <div className="bg-[#f7f7ef] rounded-2xl p-8">
              <h3 className="text-xl font-bold text-[#1e1e1f] mb-3">Image generation</h3>
              <p className="text-[#1e1e1f]/60 text-sm">
                Create custom images without leaving Lovable. Generate AI-powered visuals directly in design mode. No need to switch tools or hunt for stock photos. Get exactly what you need, when you need it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design it. Build it. Ship it. */}
      <section className="py-20 bg-[#f7f7ef]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1e1e1f] mb-4">
            Design it. Build it. Ship it.
          </h2>
          <p className="text-lg text-[#1e1e1f]/60 max-w-xl mb-16">
            Go from Figma to functional. Build real apps and working prototypes without waiting for engineering.
          </p>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#eae9e1] rounded-2xl p-8"
              >
                <h3 className="text-lg font-bold text-[#1e1e1f] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#1e1e1f]/60 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#eae9e1]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#1e1e1f] mb-6">
            Ready to see what's possible?
          </h2>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-6 py-3 bg-[#1e1e1f] text-white font-medium rounded-lg hover:bg-[#1e1e1f]/90 transition-colors"
          >
            Start building
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#f7f7ef]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#1e1e1f] mb-12">
            Frequently asked questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-[#eae9e1] rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <h3 className="font-medium text-[#1e1e1f]">{faq.question}</h3>
                  <ChevronDown className="w-5 h-5 text-[#1e1e1f]/60 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-[#1e1e1f]/60">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[#f7f7ef]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-[#1e1e1f] rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              See whats possible on Lovable
            </h2>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-[#1e1e1f] font-medium rounded-lg hover:bg-white/90 transition-colors mb-8"
            >
              Get started
            </Link>

            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-white/60 text-sm">
              <span>Full code ownership</span>
              <span>Production-ready</span>
              <span>100K Lovable projects built every day</span>
              <span>200M visits per month to Lovable-built apps</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
