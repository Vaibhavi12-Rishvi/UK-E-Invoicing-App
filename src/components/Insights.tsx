import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal";

interface Article {
  title: string;
  category: string;
  excerpt: string;
  image: string;
  href: string;
}

const articles: Article[] = [
  {
    title: "How UK E-Invoicing Will Work: Peppol, Access Points and System-to-System Exchange Explained",
    category: "How it works",
    excerpt:
      "The UK government has confirmed that mandatory e-invoicing will be introduced for VAT-registered businesses from 1 April 2029. Here is how the Peppol model and access points fit together…",
    image: "/images/How-UK-E-Invoicing-Will-Work-Peppol-Access-Points-and-System-to-System-Exchange-Explained.webp",
    href: "/how-uk-e-invoicing-will-work-peppol-access-points-and-system-to-system-exchange-explained",
  },
  {
    title: "UK E-Invoicing Becomes Mandatory from April 2029: What VAT-Registered Businesses Must Know",
    category: "Regulation",
    excerpt:
      "The UK government has confirmed in the Autumn Budget 2025 that electronic invoicing (e-invoicing) will become mandatory for VAT-registered businesses…",
    image: "/images/UK-E-Invoicing-Becomes-Mandatory-from-April-2029-What-VAT-Registered-Businesses-Must-Know-01.webp",
    href: "/uk-e-invoicing-becomes-mandatory-from-april-2029-what-vat-registered-businesses-must-know",
  },
  {
    title: "UAE E-Invoicing: Complete Guide for Businesses, Compliance, and Future Readiness",
    category: "Global guide",
    excerpt:
      "A complete guide to UAE e-invoicing: what it means for businesses, how to stay compliant and how to prepare for what comes next…",
    image: "/images/UAE-E-Invoicing-Complete-Guide-for-Businesses-Compliance-and-Future-Readiness.webp",
    href: "/resources",
  },
];

function ArticleCard({ article, index }: Readonly<{ article: Article; index: number }>) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 120}ms` }}
      className={`h-full transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
    >
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-lg shadow-royal-600/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-royal-600/15">
        <Link to={article.href} className="relative block aspect-[1.8/1] overflow-hidden bg-royal-50" tabIndex={-1} aria-hidden="true">
          <img
            src={article.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="text-lg font-bold leading-snug text-royal-600 sm:text-xl">
            <Link to={article.href} className="transition-colors hover:text-royal-700">
              {article.title}
            </Link>
          </h3>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">{article.excerpt}</p>
          <Link to={article.href} className="btn-primary btn-sm mt-6 self-start">
            Read More <span aria-hidden="true">»</span>
          </Link>
        </div>
      </article>
    </div>
  );
}

function Insights() {
  const head = useReveal<HTMLDivElement>();

  return (
    <section
      id="insights"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-royal-50 via-royal-50/60 to-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="insights-heading"
    >
      <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={head.ref}
          className={`mx-auto max-w-4xl text-center transition-all duration-700 ease-out ${head.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          <span className="inline-flex rounded-full border border-royal-100 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            Blog
          </span>
          <h2 id="insights-heading" className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
            Latest{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              Insights & Updates
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Stay informed with the latest insights, news, and developments in UK electronic invoicing
            and digital compliance.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {articles.map((a, i) => (
            <ArticleCard key={a.title} article={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Insights;
