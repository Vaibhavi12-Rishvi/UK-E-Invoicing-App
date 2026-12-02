import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, X } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/442080503432?text=Hello%20Rishvi%2C%20I%27d%20like%20to%20know%20more%20about%20UK%20e-invoicing.";
const STORAGE_KEY = "rishvi-privacy-choice";

type Choice = { analytics: boolean };

function readChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Choice) : null;
  } catch {
    return null;
  }
}
function saveChoice(c: Choice) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
  } catch {
    /* storage unavailable — choice only lasts this visit */
  }
}

function Toggle({ checked, onChange, disabled, label }: Readonly<{ checked: boolean; onChange?: (v: boolean) => void; disabled?: boolean; label: string }>) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-royal-600" : "bg-slate-300"} ${disabled ? "opacity-60" : ""}`}
    >
      <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : ""}`} />
    </button>
  );
}

function PrivacyChoices() {
  const [open, setOpen] = useState(() => readChoice() === null);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  const decide = (c: Choice) => {
    saveChoice(c);
    setOpen(false);
  };

  // let the footer "Cookie Policy" etc. reopen later via a custom event
  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener("open-privacy-choices", reopen);
    return () => window.removeEventListener("open-privacy-choices", reopen);
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="privacy-title"
      className="fixed inset-x-3 bottom-3 z-[60] animate-fade-up rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-navy-900/20 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[420px]"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 id="privacy-title" className="mx-auto text-base font-semibold text-navy-900">Your Privacy Choices</h2>
        <button
          type="button"
          aria-label="Close and reject non-essential"
          onClick={() => decide({ analytics: false })}
          className="-mr-1 -mt-1 rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-navy-900"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-600">
        We use necessary technologies to operate this website. With your permission, we may also use analytics
        technologies to understand website usage and improve our services. You can change your choice at any time
        using &ldquo;Manage consent&rdquo;.
      </p>

      {showPrefs && (
        <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 text-xs">
          <div className="flex items-center justify-between gap-4">
            <div><p className="font-semibold text-navy-900">Necessary</p><p className="text-slate-500">Required for the site to work.</p></div>
            <Toggle checked disabled label="Necessary cookies (always on)" />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div><p className="font-semibold text-navy-900">Analytics</p><p className="text-slate-500">Helps us improve our content.</p></div>
            <Toggle checked={analytics} onChange={setAnalytics} label="Analytics cookies" />
          </div>
          <button type="button" onClick={() => decide({ analytics })} className="btn-primary btn-sm w-full">Save preferences</button>
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-[auto_auto_1fr]">
        <button type="button" onClick={() => decide({ analytics: true })} className="rounded-lg bg-royal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-700">
          Accept All
        </button>
        <button type="button" onClick={() => decide({ analytics: false })} className="rounded-lg bg-royal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-700">
          Reject Non-Essential
        </button>
        <button type="button" onClick={() => setShowPrefs((s) => !s)} aria-expanded={showPrefs} className="col-span-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-navy-900 transition-colors hover:bg-slate-200 sm:col-span-1">
          View preferences
        </button>
      </div>
      <p className="mt-4 text-center text-xs">
        <Link to="/cookie-policy" className="text-royal-600 underline">Cookie Policy</Link>
        <span className="mx-2 text-slate-300">|</span>
        <Link to="/privacy-policy" className="text-royal-600 underline">Privacy Statement</Link>
      </p>
    </div>
  );
}

function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 left-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/25 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:left-5"
    >
      <span className="absolute inset-0 animate-ping-slow rounded-full bg-[#25D366]/50" aria-hidden="true" />
      <svg viewBox="0 0 32 32" className="relative h-8 w-8" fill="currentColor" aria-hidden="true">
        <path d="M16.01 3C9.38 3 4 8.37 4 15c0 2.37.69 4.58 1.88 6.45L4 29l7.75-1.84A12 12 0 0 0 16 28c6.63 0 12-5.37 12-12S22.64 3 16.01 3Zm0 21.8c-1.9 0-3.67-.55-5.16-1.5l-.37-.22-4.6 1.1 1.15-4.48-.24-.38A9.78 9.78 0 0 1 6.2 15c0-5.4 4.4-9.8 9.81-9.8 5.4 0 9.79 4.4 9.79 9.8 0 5.4-4.39 9.8-9.79 9.8Zm5.4-7.34c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-5 right-4 z-50 grid h-11 w-11 place-items-center rounded-lg bg-royal-600 text-white shadow-lg shadow-royal-600/30 transition-all hover:bg-royal-700 sm:right-5 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

export default function FloatingWidgets() {
  return (
    <>
      <WhatsAppButton />
      <BackToTop />
      <PrivacyChoices />
    </>
  );
}
