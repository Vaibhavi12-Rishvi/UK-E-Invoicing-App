import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import type { NavItem } from "../models/navigation.model";

const navigation: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "Why Us", path: "/#why-us" },
  {
    label: "Services",
    path: "/#services",
  },
  { label: "Integration", path: "/#integration" },
  { label: "Resources", path: "/#insights" },
  { label: "Contact Us", path: "/#contact" },
];

const serviceDescriptions: Record<string, string> = {
  "E-Invoicing Consultation": "Readiness reviews & compliance roadmaps",
  "System Integration": "Connect your ERP, accounting & e-commerce stack",
  "Software Development": "Bespoke invoicing tools built for your workflow",
  "E-Invoicing Solutions": "Ready-to-deploy automated invoicing platform",
};

const linkBase =
  "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200";
const linkClass = ({ isActive }: { isActive: boolean }) =>
  `${linkBase} ${
    isActive
      ? "bg-royal-50 text-royal-600"
      : "text-slate-600 hover:bg-slate-100 hover:text-navy-900"
  }`;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 8 5 5 5-5" />
    </svg>
  );
}

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5"
      aria-label="UK E-Invoice home"
    >
      <img
        src="/images/rishvi-logo.webp"
        alt="Rishvi Hyper Commerce"
        className="h-9 w-auto lg:h-11"
      />
    </Link>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false); // desktop dropdown
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  // Items are "/#section" anchors: active when pathname and hash both match
  const isItemActive = (p: string) => {
    const [path, h] = p.split("#");
    return pathname === path && (h ? hash === `#${h}` : !hash);
  };
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openDropdown = () => {
    clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeDropdown = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 120);
  };
  const closeAll = () => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/80 bg-white/90 shadow-sm shadow-navy-900/5 backdrop-blur-md"
          : "border-transparent bg-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Logo />

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navigation.map((item) =>
            item.children ? (
              <div
                key={item.path}
                className="relative flex items-center"
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
              >
                <NavLink
                  to={item.path}
                  className={linkClass}
                  onClick={closeAll}
                >
                  {item.label}
                </NavLink>
                <button
                  type="button"
                  aria-label="Toggle services menu"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((o) => !o)}
                  className="-ml-2 rounded-full p-1.5 text-slate-500 transition-colors hover:text-royal-600"
                >
                  <Chevron open={servicesOpen} />
                </button>

                <div
                  className={`absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-3 transition-all duration-200 ${
                    servicesOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-2 opacity-0"
                  }`}
                >
                  <ul className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-navy-900/10">
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <NavLink
                          to={child.path}
                          onClick={closeAll}
                          className={({ isActive }) =>
                            `group flex items-start gap-3 rounded-xl p-3 transition-colors ${
                              isActive ? "bg-royal-50" : "hover:bg-royal-50"
                            }`
                          }
                        >
                          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-royal-100 text-royal-600 transition-colors group-hover:bg-royal-600 group-hover:text-white">
                            <svg
                              viewBox="0 0 20 20"
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M4 10h12m0 0-4-4m4 4-4 4" />
                            </svg>
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-navy-900">
                              {child.label}
                            </span>
                            <span className="block text-xs text-slate-500">
                              {serviceDescriptions[child.label]}
                            </span>
                          </span>
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={linkClass({ isActive: isItemActive(item.path) })}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/#contact" className="btn-primary btn-sm group">
            Book a Consultation
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 10h12m0 0-4-4m4 4-4 4" />
            </svg>
          </Link>
        </div>

        {/* Hamburger */}
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl text-navy-900 transition-colors hover:bg-slate-100 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((o) => !o)}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 bg-white shadow-xl transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav
          className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
          aria-label="Mobile"
        >
          {navigation.map((item) =>
            item.children ? (
              <div key={item.path}>
                <div className="flex items-center">
                  <NavLink
                    to={item.path}
                    onClick={closeAll}
                    className={({ isActive }) =>
                      `flex-1 rounded-xl px-4 py-3 text-base font-medium ${isActive ? "bg-royal-50 text-royal-600" : "text-slate-700"}`
                    }
                  >
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Toggle services menu"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((o) => !o)}
                    className="grid h-11 w-11 place-items-center rounded-xl text-slate-600 hover:bg-slate-100"
                  >
                    <Chevron open={mobileServicesOpen} />
                  </button>
                </div>
                <div
                  className={`grid transition-all duration-300 ${mobileServicesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <ul className="overflow-hidden">
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <NavLink
                          to={child.path}
                          onClick={closeAll}
                          className={({ isActive }) =>
                            `ml-4 block rounded-xl border-l-2 px-4 py-2.5 text-sm ${isActive ? "border-royal-600 font-semibold text-royal-600" : "border-slate-200 text-slate-600 hover:text-royal-600"}`
                          }
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeAll}
                className={`rounded-xl px-4 py-3 text-base font-medium ${isItemActive(item.path) ? "bg-royal-50 text-royal-600" : "text-slate-700 hover:bg-slate-50"}`}
              >
                {item.label}
              </Link>
            ),
          )}
          <Link
            to="/#contact"
            onClick={closeAll}
            className="btn-primary mt-3 w-full"
          >
            Book Now
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
