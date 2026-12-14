import Image from "next/image";
import Link from "next/link";
import {
  LinkedInIcon,
  InstagramIcon,
  FacebookIcon,
  YouTubeIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./ui";

const QUICK_LINKS = [
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Our Clients & Partners", href: "/our-clients" },
  { name: "Where We Source & Serve", href: "/where-we-source-serve" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
  { name: "Partner", href: "/partner" },
];

const SERVICE_LINKS = [
  { name: "International Recruitment", href: "/services/international-recruitment" },
  { name: "Turnkey Solutions", href: "/services/turnkey-solutions" },
  { name: "Construction Recruitment", href: "/services/construction-recruitment" },
  { name: "Europe Staffing", href: "/services/europe-staffing" },
  { name: "Deputation Manpower", href: "/services/deputation-manpower" },
  { name: "National Recruitment", href: "/services/national-recruitment" },
];

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/al-zahra-human-resource-consultancy/home/",
    Icon: LinkedInIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/alzahrahrc/",
    Icon: InstagramIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61588720289171",
    Icon: FacebookIcon,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@ALZAHRAHRC",
    Icon: YouTubeIcon,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@alzahrahrc",
    Icon: TikTokIcon,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/971559996543",
    Icon: WhatsAppIcon,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="site-footer" className="bg-[#1A1D1A] text-[#F7F5F0] font-sans border-t border-[#2E332E]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 md:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-12 border-b border-[#2E332E]">
          {/* Column 1: Legal Name, Logo, Licence Line & Approved Socials */}
          <div className="space-y-4 lg:col-span-4">
            <Link
              href="/"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-[4px]"
              aria-label="Al Zahra Human Resource Consultancy — Home"
            >
              <Image
                src="/Zahra Logo Footer.png"
                alt="Al Zahra Human Resource Consultancy logo"
                width={1676}
                height={454}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="text-sm font-semibold text-white">
              Al Zahra Human Resource Consultancy
            </p>
            <p className="text-sm text-[#D5D2CA] leading-relaxed">
              Dubai-headquartered overseas recruitment company operating since 2001, serving employers across the Gulf and Europe.
            </p>
            <p className="text-xs text-[#D5D2CA] leading-relaxed">
              Licensed recruitment agencies in our branch offices. Licence details available on request.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#2E332E] bg-[#222622] text-[#F7F5F0] hover:bg-[#185D33] hover:border-[#185D33] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1D1A]"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.06em] text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#D5D2CA] hover:text-white transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.06em] text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#D5D2CA] hover:text-white transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Offices & Contact */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.06em] text-white">
              Offices &amp; Contact
            </h3>

            <div className="space-y-3 text-sm text-[#D5D2CA]">
              <div>
                <p className="font-semibold text-white">Dubai Head Office</p>
                <p>401, NGI Building, Port Saeed, Deira, Dubai, UAE</p>
                <a
                  href="tel:+97145808141"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  +971 4 580 8141
                </a>
              </div>

              <div>
                <p className="font-semibold text-white">India Office</p>
                <p>714, Ellora Olearise, Kopar Khairane MIDC, Navi Mumbai, India</p>
              </div>

              <div>
                <p className="font-semibold text-white">Nepal Office</p>
                <p>Thapagaun-10, New Baneshwor, Kathmandu, Nepal</p>
              </div>

              <div className="pt-1 space-y-1">
                <p>
                  Email:{" "}
                  <a
                    href="mailto:info@alzahrahr.com"
                    className="text-white underline underline-offset-4 hover:text-[#D5D2CA]"
                  >
                    info@alzahrahr.com
                  </a>
                </p>
                <p>
                  WhatsApp:{" "}
                  <a
                    href="https://wa.me/971559996543"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4 hover:text-[#D5D2CA] tabular-nums"
                  >
                    +971 55 999 6543
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D5D2CA]">
          <p>© {currentYear} Al Zahra Human Resource Consultancy. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-white transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
