import Link from "next/link";
import { Globe } from "lucide-react";

export function Footer() {
  const footerLinks = {
    company: [
      { href: "/careers", label: "Careers" },
      { href: "/brand", label: "Press & media" },
      { href: "/enterprise", label: "Enterprise" },
      { href: "/security", label: "Security" },
      { href: "/trust", label: "Trust center" },
      { href: "/partnerships", label: "Partnerships" },
    ],
    product: [
      { href: "/pricing", label: "Pricing" },
      { href: "/students", label: "Student discount" },
      { href: "/founders", label: "Founders" },
      { href: "/product-managers", label: "Product Managers" },
      { href: "/designers", label: "Designers" },
      { href: "/marketers", label: "Marketers" },
      { href: "/prototypes", label: "Prototyping" },
      { href: "/tools", label: "Internal Tools" },
      { href: "/connections", label: "Connections" },
      { href: "/changelog", label: "Changelog" },
      { href: "/status", label: "Status" },
    ],
    resources: [
      { href: "/learn", label: "Learn" },
      { href: "/templates", label: "Templates" },
      { href: "/guides", label: "Guides" },
      { href: "/videos", label: "Videos" },
      { href: "/blog", label: "Blog" },
      { href: "/support", label: "Support" },
    ],
    legal: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/cookies", label: "Cookie settings" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/platform-rules", label: "Platform rules" },
      { href: "/abuse", label: "Report abuse" },
      { href: "/security", label: "Report security concerns" },
      { href: "/dpa", label: "DPA" },
    ],
    community: [
      { href: "/experts/apply", label: "Apply to our expert program" },
      { href: "/experts", label: "Hire a Lovable expert" },
      { href: "/affiliates", label: "Affiliates" },
      { href: "https://discord.com/invite/lovable-dev", label: "Discord" },
      { href: "https://reddit.com/r/lovable", label: "Reddit" },
      { href: "https://twitter.com/Lovable", label: "X / Twitter" },
      { href: "https://www.youtube.com/@lovable", label: "YouTube" },
      { href: "https://www.linkedin.com/company/lovable-dev/", label: "LinkedIn" },
    ],
  };

  return (
    <footer className="bg-[#f7f7ef] border-t border-[#1e1e1f]/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Logo Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <img
                src="https://ext.same-assets.com/143046761/2474106721.svg"
                alt="Lovable"
                className="h-8 w-8"
              />
            </Link>
            <div className="flex items-center gap-2 text-sm text-[#97938e]">
              <Globe className="w-4 h-4" />
              <span>EN</span>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-medium text-[#97938e] mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#1e1e1f] hover:text-[#1e1e1f]/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-medium text-[#97938e] mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#1e1e1f] hover:text-[#1e1e1f]/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-medium text-[#97938e] mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#1e1e1f] hover:text-[#1e1e1f]/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-medium text-[#97938e] mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#1e1e1f] hover:text-[#1e1e1f]/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-sm font-medium text-[#97938e] mb-4">Community</h4>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#1e1e1f] hover:text-[#1e1e1f]/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FooterDark() {
  const footerLinks = {
    company: [
      { href: "/careers", label: "Careers" },
      { href: "/brand", label: "Press & media" },
      { href: "/enterprise", label: "Enterprise" },
      { href: "/security", label: "Security" },
      { href: "/trust", label: "Trust center" },
      { href: "/partnerships", label: "Partnerships" },
    ],
    product: [
      { href: "/pricing", label: "Pricing" },
      { href: "/students", label: "Student discount" },
      { href: "/founders", label: "Founders" },
      { href: "/product-managers", label: "Product Managers" },
      { href: "/designers", label: "Designers" },
      { href: "/marketers", label: "Marketers" },
      { href: "/prototypes", label: "Prototyping" },
      { href: "/tools", label: "Internal Tools" },
      { href: "/connections", label: "Connections" },
      { href: "/changelog", label: "Changelog" },
      { href: "/status", label: "Status" },
    ],
    resources: [
      { href: "/learn", label: "Learn" },
      { href: "/templates", label: "Templates" },
      { href: "/guides", label: "Guides" },
      { href: "/videos", label: "Videos" },
      { href: "/blog", label: "Blog" },
      { href: "/support", label: "Support" },
    ],
    legal: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/cookies", label: "Cookie settings" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/platform-rules", label: "Platform rules" },
      { href: "/abuse", label: "Report abuse" },
      { href: "/security", label: "Report security concerns" },
      { href: "/dpa", label: "DPA" },
    ],
    community: [
      { href: "/experts/apply", label: "Apply to our expert program" },
      { href: "/experts", label: "Hire a Lovable expert" },
      { href: "/affiliates", label: "Affiliates" },
      { href: "https://discord.com/invite/lovable-dev", label: "Discord" },
      { href: "https://reddit.com/r/lovable", label: "Reddit" },
      { href: "https://twitter.com/Lovable", label: "X / Twitter" },
      { href: "https://www.youtube.com/@lovable", label: "YouTube" },
      { href: "https://www.linkedin.com/company/lovable-dev/", label: "LinkedIn" },
    ],
  };

  return (
    <footer className="bg-[#1e1e1f] border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Logo Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <img
                src="https://ext.same-assets.com/143046761/2474106721.svg"
                alt="Lovable"
                className="h-8 w-8"
              />
            </Link>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <Globe className="w-4 h-4" />
              <span>EN</span>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-medium text-white/50 mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white hover:text-white/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-medium text-white/50 mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white hover:text-white/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-medium text-white/50 mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white hover:text-white/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-medium text-white/50 mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white hover:text-white/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-sm font-medium text-white/50 mb-4">Community</h4>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white hover:text-white/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
