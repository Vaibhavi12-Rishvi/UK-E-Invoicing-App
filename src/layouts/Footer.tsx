import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import type { NavItem } from "../models/navigation.model";
import { useReveal } from "../hooks/useReveal";

const quickLinks: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "Why Us", path: "/#why-us" },
  { label: "Services", path: "/#services" },
  { label: "FAQ's", path: "/#faq" },
  { label: "Blog", path: "/resources" },
];

const solutions: NavItem[] = [
  { label: "E-Invoicing Integration", path: "/services/e-invoicing-solutions" },
  { label: "ERP & Accounting Integration", path: "/services/system-integration" },
  { label: "Digital Invoice Automation", path: "/services/software-development" },
  { label: "Compliance Readiness", path: "/services/e-invoicing-consultation" },
  { label: "System Consultancy", path: "/services/e-invoicing-consultation" },
];

const legal: NavItem[] = [
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Cookie Policy", path: "/cookie-policy" },
  { label: "Terms & Conditions", path: "/terms-and-conditions" },
];

/* Lucide v1 no longer ships brand icons, so the social glyphs are inline SVGs. */
const socials: { name: string; href: string; icon: ReactNode }[] = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/rishviltd/",
    icon: <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/rishvi-ltd/",
    icon: <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@rishviltd",
    icon: <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/rishviltd/?hl=en",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" />
      </>
    ),
  },
];

function LinkList({ title, links }: Readonly<{ title: string; links: NavItem[] }>) {
  return (
    <div>
      <h3 className="text-base font-bold text-navy-900">{title}</h3>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.path}
              className="group inline-flex items-center gap-2 text-sm text-slate-600 transition-colors hover:text-royal-600"
            >
              <span className="h-px w-3 bg-royal-500/50 transition-all duration-300 group-hover:w-5 group-hover:bg-royal-600" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.1);

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-royal-50 to-white">
      <div className="h-1 w-full bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true" />

      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-4 pb-8 pt-14 transition-all duration-700 ease-out sm:px-6 lg:px-8 lg:pt-20 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.3fr] lg:gap-12">
          {/* brand */}
          <div>
            <Link to="/" aria-label="Rishvi home">
              <img src="/images/rishvi-logo.webp" alt="Rishvi Hyper Commerce" className="h-11 w-auto" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-600">
              Helping businesses prepare for the transition to electronic invoicing in the UK through
              system integration, automation, and compliance readiness.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-royal-600 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-gradient-to-br hover:from-royal-600 hover:to-violet-500 hover:text-white hover:shadow-lg hover:shadow-royal-600/30"
                >
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <LinkList title="Quick Links" links={quickLinks} />
          <LinkList title="Solutions" links={solutions} />

          {/* contact */}
          <div>
            <h3 className="text-base font-bold text-navy-900">Contact Information</h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-600">
              <li>
                <a href="mailto:info@rishvi.co.uk" className="group flex items-center gap-3 transition-colors hover:text-royal-600">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-royal-50 text-royal-600 transition-colors group-hover:bg-royal-600 group-hover:text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  info@rishvi.co.uk
                </a>
              </li>
              <li>
                <a href="tel:+442080503432" className="group flex items-center gap-3 transition-colors hover:text-royal-600">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-royal-50 text-royal-600 transition-colors group-hover:bg-royal-600 group-hover:text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  +44 20 8050 3432
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-royal-50 text-royal-600">
                  <MapPin className="h-4 w-4" />
                </span>
                <address className="not-italic leading-relaxed">
                  Suite 1, 1st Floor, 730 Romford Road, London E12 6BT
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-center text-sm text-slate-500 md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Rishvi Ltd. All rights reserved.</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.label}>
                <Link to={l.path} className="transition-colors hover:text-royal-600">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
