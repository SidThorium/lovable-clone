import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const buildingFeatures = [
  {
    title: "Landing pages & microsites",
    description: "Launch campaign pages, product launches, or website rebuilds with tracked CTAs and SEO-ready markup. Pull brand guidelines from Notion or Confluence to stay on-brand.",
  },
  {
    title: "ROI calculators & interactive tools",
    description: "Build pricing estimators, product configurators, or savings calculators that show prospects real value. Connect to your CRM to track conversions.",
  },
  {
    title: "Event pages",
    description: "Create registration pages, speaker profiles, agendas, and live schedules. Update content in real time as your event evolves.",
  },
  {
    title: "Marketing automation & internal tools",
    description: "Build dashboards, campaign trackers, lead scoring tools, or workflow automation to streamline your team's operations. Turn manual processes into scalable systems.",
  },
];

const whyFeatures = [
  {
    title: "Launch without waiting",
    description: "Go from idea to live page in hours. No engineering tickets, no waiting on sprints. Update copy and creative yourself, iterate as often as you need.",
  },
  {
    title: "Experiment freely",
    description: "Launch quickly and see what resonates. Try different approaches, gather feedback, and iterate based on what you learn. No waiting for dev cycles to test new ideas.",
  },
  {
    title: "Stay on-brand",
    description: "Pull brand guidelines from Notion or Confluence. Themes keep design consistent across campaigns. Generate on-brand images with AI.",
  },
  {
    title: "Build together",
    description: "Build independently or bring in your team. Designers can polish visuals, engineers can review when needed.",
  },
];

const faqs = [
  {
    question: "Can I keep everything on brand?",
    answer: "You can keep all your projects on brand by using themes at the workspace level to keep pages consistent. You also have full visual control to make pages look exactly as desired.",
  },
  {
    question: "Do I need engineering?",
    answer: "You do not need engineering resources for most of the work, you can draft, iterate and refine landing pages or internal tooling within marketing. Developers can review code via GitHub when needed.",
  },
  {
    question: "What integrations work with Lovable?",
    answer: "You can connect Lovable to your marketing stack though several integrations: Notion and Confluence to provide context around what youre building, Google Analytics and Meta Pixel for tracking and CRMs for lead capture. Its also possible to integrate with hundreds of other tools through n8n.",
  },
  {
    question: "What about SEO?",
    answer: "When you ship a landing page or an app using Lovable, it will include automatic SEO optimization and meta tags. You can also ask Lovable to create a sitemap.",
  },
];

const testimonials = [
  {
    quote: "We could have paid an external company $80,000, and it would have taken six months. With Lovable, it took less than one month.",
    name: "Laura Stevenson",
    role: "SVP Marketing",
    image: "https://ext.same-assets.com/143046761/2041040268.jpeg",
  },
  {
    quote: "Tools like Lovable allow you to build layers that connect your applications and make the workflow much more attractive than what we can get with existing tools.",
    name: "Chris De Vylder",
    role: "CRO",
    image: "https://ext.same-assets.com/143046761/1894328282.jpeg",
  },
];

export default function MarketersPage() {
  return (
    <div className="min-h-screen bg-[#f7f7ef]">
      <Header variant="light" />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-16 overflow-hidden">
        {/* Decorative Cards */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Left card */}
          <div className="absolute left-4 top-1/3 w-48 bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-[#1e1e1f]" />
              <div className="w-3 h-3 rounded-full bg-[#1e1e1f]/30" />
              <div className="w-3 h-3 rounded-full bg-[#1e1e1f]/30" />
            </div>
            <div className="mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#a855f7] to-[#f09ce4] rounded-lg" />
            </div>
            <h3 className="font-bold text-[#1e1e1f] text-lg mb-1">Welcome</h3>
            <h3 className="font-bold text-[#1e1e1f] text-lg">to Acme</h3>
          </div>

          {/* Center card */}
          <div className="absolute left-1/3 top-1/3 w-64 bg-gradient-to-br from-[#fa8c5b] via-[#fa2c6d] to-[#f09ce4] rounded-xl shadow-lg overflow-hidden">
            <div className="flex items-center gap-2 p-3">
              <div className="w-2.5 h-2.5 rounded-full bg-white/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
            </div>
            <div className="flex justify-center items-end pb-4 h-32">
              <svg className="w-32 h-20 text-white" viewBox="0 0 100 60" fill="currentColor">
                <path d="M10 50 L30 30 L50 40 L70 20 L90 35" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </div>
          </div>

          {/* Right card */}
          <div className="absolute right-4 top-1/3 w-56 bg-[#1e1e1f] rounded-xl shadow-lg p-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-white/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
            </div>
            <h3 className="font-bold text-white text-lg mb-2 text-center">
              Create your own
              <br />
              profile card
            </h3>
            <div className="flex justify-center">
              <div className="w-16 h-12 bg-gradient-to-br from-[#a855f7] to-[#f09ce4] rounded-lg" />
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-[#1e1e1f]/70 mb-4">Lovable for marketers</p>

          <h1 className="text-5xl md:text-7xl font-bold text-[#1e1e1f] mb-6 tracking-tight italic">
            Now you can ship
          </h1>

          <p className="text-xl text-[#1e1e1f]/60 mb-8 max-w-lg mx-auto">
            Build on-brand landing pages, internal tools and experimental products in hours instead of weeks.
          </p>

          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-6 py-3 bg-[#1e1e1f] text-white font-medium rounded-lg hover:bg-[#1e1e1f]/90 transition-colors"
          >
            Get started
          </Link>
        </div>
      </section>

      {/* What marketers are building */}
      <section className="py-20 bg-[#eae9e1]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1e1e1f] mb-16 max-w-2xl">
            What marketers are building with Lovable
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {buildingFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-[#f7f7ef] rounded-2xl p-8"
              >
                <h3 className="text-xl font-bold text-[#1e1e1f] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#1e1e1f]/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#f7f7ef]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#1e1e1f] mb-12">
            Real teams, real results
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-[#eae9e1] rounded-2xl p-8">
                <p className="text-[#1e1e1f] mb-6 text-lg leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-[#1e1e1f]">{testimonial.name}</p>
                    <p className="text-sm text-[#1e1e1f]/60">{testimonial.role}</p>
                  </div>
                </div>
                <Link
                  href="/blog"
                  className="inline-block mt-4 text-sm text-[#fa2c6d] hover:underline"
                >
                  Read the full story
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Build your ideas in minutes */}
      <section className="py-20 bg-[#eae9e1]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1e1e1f] mb-6">
            Build your ideas in minutes
          </h2>
          <p className="text-lg text-[#1e1e1f]/60 max-w-xl mb-16">
            Drop in a screenshot or prompt, and Lovable builds it. Draft, get feedback and iterate on pages or apps faster in their production-ready state.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#f7f7ef] rounded-2xl p-8">
              <h3 className="text-lg font-bold text-[#1e1e1f] mb-3">Build in minutes</h3>
              <p className="text-[#1e1e1f]/60 text-sm">
                Drop in a screenshot or prompt, and Lovable builds it. Draft, get feedback and iterate on pages or apps in real time.
              </p>
            </div>
            <div className="bg-[#f7f7ef] rounded-2xl p-8">
              <h3 className="text-lg font-bold text-[#1e1e1f] mb-3">Refine visually</h3>
              <p className="text-[#1e1e1f]/60 text-sm">
                Edit directly on canvas: copy, layouts, colors, spacing, images. Test different headlines, generate images with AI and iterate until it's just right.
              </p>
            </div>
            <div className="bg-[#f7f7ef] rounded-2xl p-8">
              <h3 className="text-lg font-bold text-[#1e1e1f] mb-3">Go live</h3>
              <p className="text-[#1e1e1f]/60 text-sm">
                One-click publish with custom domain and SEO optimization. Update anytime. Hand off to engineering when you need to scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why marketers choose Lovable */}
      <section className="py-20 bg-[#f7f7ef]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#1e1e1f] mb-12 text-center">
            The most innovative marketers choose Lovable to
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-[#eae9e1] rounded-2xl p-6"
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

      {/* CTA */}
      <section className="py-16 bg-[#eae9e1]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#1e1e1f] mb-6">
            Ready to see whats possible?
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
