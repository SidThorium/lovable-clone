import { Header } from "@/components/Header";
import { FooterDark } from "@/components/Footer";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const universities = [
  { name: "Stanford", logo: "https://ext.same-assets.com/143046761/1419161272.svg" },
  { name: "ETH Zurich", logo: "https://ext.same-assets.com/143046761/449972580.svg" },
  { name: "Cambridge", logo: "https://ext.same-assets.com/143046761/408189570.svg" },
  { name: "Harvard", logo: "https://ext.same-assets.com/143046761/4023680686.svg" },
  { name: "Princeton", logo: "https://ext.same-assets.com/143046761/1460606472.svg" },
  { name: "KTH", logo: "https://ext.same-assets.com/143046761/1714488878.svg" },
  { name: "NUS", logo: "https://ext.same-assets.com/143046761/3643648084.svg" },
  { name: "Oxford", logo: "https://ext.same-assets.com/143046761/2873078907.svg" },
];

const benefits = [
  {
    title: "Verify your status",
    description: "Enter your student ID and we'll unlock the status for you.",
    icon: "form",
  },
  {
    title: "50% off",
    description: "One year of Lovable Pro for just $12.50/month.",
    icon: "discount",
  },
  {
    title: "Build with AI",
    description: "Make quality apps with AI in minutes.",
    icon: "ai",
  },
];

const testimonials = [
  {
    quote: "Instead of a corporate internship, I chose to build my own startup. After three intense months, my startup is nearly complete and launching soon thanks to Lovable!",
    name: "Stephen Albright",
    age: 29,
    university: "Duke University",
    flag: "https://ext.same-assets.com/143046761/1528577021.svg",
  },
  {
    quote: "I've built a start-up entirely using Lovable. I launched this B2B SaaS side hustle just two months ago and I've already secured two major pilot customers.",
    name: "Ole Clauß",
    age: 21,
    university: "WHU",
    flag: "https://ext.same-assets.com/143046761/148246150.svg",
  },
  {
    quote: "We built a chatbot for Samsung Iberia using Lovable as the front-end. Our project won the best project award! Lovable let us focus on perfecting the assistant rather than building a front-end.",
    name: "Arpit Kothari",
    age: 25,
    university: "IE Business School",
    flag: "https://ext.same-assets.com/143046761/2095483131.svg",
  },
  {
    quote: "I'm using Lovable to build a platform that democratizes truth by providing news from all sides, highlighting bias and discrepancy, all while making it easy-to-digest.",
    name: "Abeer Rao",
    age: 17,
    university: "Aalto University",
    flag: "https://ext.same-assets.com/143046761/3348103743.svg",
  },
  {
    quote: "I built and launched a travel community website in just a week with Lovable. This project even landed me an internship - after a quick live demo, they offered me the role on the spot!",
    name: "Teoman Yamaci",
    age: 22,
    university: "Sabanci University",
    flag: "https://ext.same-assets.com/143046761/3892021810.svg",
  },
  {
    quote: "I built a prototype for a school project using Lovable and it genuinely helped me pass the course. I also created an AI-powered exam question generator for lecturers.",
    name: "Ameer Ismail",
    age: 19,
    university: "Kaduna Polytechnic",
    flag: "https://ext.same-assets.com/143046761/3350913945.svg",
  },
];

const faqs = [
  { question: "How do I verify my student status?" },
  { question: "What universities are eligible for the student discount?" },
  { question: "How much is the student discount?" },
  { question: "How long does the student discount last?" },
  { question: "Can I transfer my discount to a friend?" },
  { question: "Does the student discount apply to existing customers?" },
  { question: "I already have a Lovable account with a non-student email. Can I transfer existing projects?" },
  { question: "My student email will be deactivated soon. How can I maintain access to my projects?" },
  { question: "I am a teacher. Can I still get the student discount?" },
  { question: "Do you offer discounts for nonprofits?" },
  { question: "I represent a university. Can I buy a bulk license to get a discount for my students?" },
];

export default function StudentsPage() {
  return (
    <div className="min-h-screen bg-[#1e1e1f]">
      <Header variant="dark" />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-16 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 gradient-students" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 tracking-tight">
            Students get Lovable
          </h1>
          <h2 className="text-5xl md:text-7xl font-bold text-gradient mb-8 tracking-tight">
            for half the price
          </h2>

          <p className="text-xl text-white/70 mb-10">
            Verify your student status and receive up to 50% off
          </p>

          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1e1e1f] font-medium rounded-lg hover:bg-white/90 transition-colors text-lg"
          >
            Verify Student Status
          </Link>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
            <span className="text-sm">Explore more</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </section>

      {/* University Logos */}
      <section className="py-12 bg-[#1e1e1f] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-white/50 text-sm mb-8">
            Trusted by thousands of students at leading universities
          </p>

          <div className="relative overflow-hidden">
            <div className="flex gap-12 animate-marquee">
              {[...universities, ...universities].map((uni, index) => (
                <img
                  key={index}
                  src={uni.logo}
                  alt={uni.name}
                  className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Get started with benefits */}
      <section className="py-20 bg-[#1e1e1f]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Get started
                <br />
                with benefits
              </h2>
            </div>
            <p className="text-white/60 max-w-md">
              Verify your student status with your educational email or student ID to get instant access to 50% off Lovable Pro.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Verify Card */}
            <div className="bg-white rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#fa8c5b] via-[#fa2c6d] to-[#a855f7] opacity-20 blur-3xl" />
              <div className="relative">
                <div className="w-10 h-10 mb-4">
                  <img
                    src="https://ext.same-assets.com/143046761/2474106721.svg"
                    alt="Lovable"
                    className="w-full h-full"
                  />
                </div>
                <h3 className="font-bold text-[#1e1e1f] text-lg mb-4">Verify Student Status</h3>
                <p className="text-[#1e1e1f]/60 text-sm mb-4">
                  Please provide your information to verify your educational status and unlock student benefits.
                </p>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-[#1e1e1f]/50 block mb-1">Role</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-sm">
                        <div className="w-4 h-4 rounded-full border-2 border-[#1e1e1f] flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-[#1e1e1f]" />
                        </div>
                        Student
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#1e1e1f]/50">
                        <div className="w-4 h-4 rounded-full border-2 border-[#1e1e1f]/30" />
                        Teacher
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-[#1e1e1f]/50 block mb-1">Email Address</label>
                    <div className="h-8 bg-[#f7f7ef] rounded-lg" />
                  </div>
                </div>
              </div>
              <p className="text-[#1e1e1f]/60 text-sm mt-4">
                Enter your student ID and we'll unlock the status for you.
              </p>
            </div>

            {/* 50% Off Card */}
            <div className="bg-gradient-to-br from-[#1e1e1f] via-[#2a2a4a] to-[#1e3a5f] rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[#fa2c6d]/20 to-transparent" />
              <div className="relative h-full flex flex-col justify-end">
                <p className="text-6xl font-bold text-[#fa2c6d] mb-4">50% off</p>
                <p className="text-white/60 text-sm">
                  One year of Lovable Pro for just $12.50/month.
                </p>
              </div>
            </div>

            {/* AI Card */}
            <div className="bg-gradient-to-br from-[#2a2a4a] to-[#1e1e3f] rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-24 h-24 bg-gradient-to-br from-[#fa8c5b] via-[#fa2c6d] to-[#a855f7] rounded-full blur-xl opacity-50" />
              </div>
              <div className="relative h-full flex flex-col justify-end">
                <p className="text-white/60 text-sm">
                  Make quality apps with AI in minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#1e1e1f]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">
            Lovable is used by students worldwide
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-[#2a2a2b] rounded-2xl p-6 border border-white/10"
              >
                <p className="text-white/80 mb-6 leading-relaxed">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.flag}
                    alt=""
                    className="w-6 h-6"
                  />
                  <div>
                    <p className="font-semibold text-white">
                      {testimonial.name} ({testimonial.age})
                    </p>
                    <p className="text-sm text-white/50">{testimonial.university}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#1e1e1f]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-12">
            FAQ Student Discount
          </h2>

          <div className="space-y-2">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-white/10 py-4 flex items-center justify-between group cursor-pointer hover:border-white/20 transition-colors"
              >
                <h3 className="text-white/80 group-hover:text-white transition-colors">
                  {faq.question}
                </h3>
                <ChevronDown className="w-5 h-5 text-white/40 group-hover:text-white/60 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1f] via-[#2a3a5a] to-[#fa8c5b]/30" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            Join thousands of students already building with Lovable. Verify your student status and unlock 50% off today.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1e1e1f] font-medium rounded-lg hover:bg-white/90 transition-colors text-lg"
          >
            Verify Student Status
          </Link>
        </div>
      </section>

      <FooterDark />
    </div>
  );
}
