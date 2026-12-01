import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

const empty: ContactFormData = { name: "", email: "", phone: "", company: "", message: "" };

const fields: { key: keyof ContactFormData; label: string; type: string; required?: boolean; autoComplete: string }[] = [
  { key: "name", label: "Name", type: "text", required: true, autoComplete: "name" },
  { key: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { key: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { key: "company", label: "Company Name", type: "text", autoComplete: "organization" },
];

const inputClass =
  "peer w-full rounded-xl border border-slate-200 bg-white px-4 pb-2 pt-6 text-sm text-navy-900 shadow-sm outline-none transition-all placeholder-transparent focus:border-royal-500 focus:ring-4 focus:ring-royal-500/15";
const labelClass =
  "pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-royal-600";

const MAP_SRC =
  "https://www.google.com/maps?q=Rishvi+Ltd,+730+Romford+Road,+London+E12+6BT&output=embed";

/**
 * Pass `onSubmit` to send the request to your backend/API. Without it the form
 * only validates and shows the success state (nothing is transmitted).
 */
function TalkToExperts({ onSubmit }: Readonly<{ onSubmit?: (data: ContactFormData) => Promise<void> }>) {
  const intro = useReveal<HTMLDivElement>();
  const mapRef = useReveal<HTMLDivElement>();
  const [data, setData] = useState<ContactFormData>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await onSubmit?.(data);
      setData(empty);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="talk-heading"
    >
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-royal-50 shadow-2xl shadow-royal-600/10">
          <div className="grid lg:grid-cols-2">
            {/* form */}
            <div
              ref={intro.ref}
              className={`p-6 transition-all duration-700 ease-out sm:p-10 lg:p-12 ${intro.visible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
            >
              <span className="inline-flex rounded-full border border-royal-100 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
                Get in touch
              </span>
              <h2 id="talk-heading" className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
                Talk to Our{" "}
                <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
                  Experts
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Have questions about UK e-invoicing or need guidance on preparing your systems for the
                upcoming digital invoicing requirements? Our team is here to help. Fill out the form and
                we will get back to you shortly.
              </p>

              {status === "sent" ? (
                <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center" role="status">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h3 className="mt-3 text-lg font-bold text-navy-900">Request received</h3>
                  <p className="mt-1 text-sm text-slate-600">Thank you — we will get back to you shortly.</p>
                  <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm font-semibold text-royal-600 hover:underline">
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {fields.map((f) => (
                      <div key={f.key} className="relative">
                        <input
                          id={`contact-${f.key}`}
                          name={f.key}
                          type={f.type}
                          value={data[f.key]}
                          onChange={handleChange}
                          required={f.required}
                          autoComplete={f.autoComplete}
                          placeholder={f.label}
                          className={inputClass}
                        />
                        <label htmlFor={`contact-${f.key}`} className={labelClass}>
                          {f.label}
                          {f.required && " *"}
                        </label>
                      </div>
                    ))}
                  </div>

                  <div className="relative">
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={data.message}
                      onChange={handleChange}
                      required
                      placeholder="Message"
                      className={`${inputClass} resize-none`}
                    />
                    <label htmlFor="contact-message" className={labelClass}>
                      Message *
                    </label>
                  </div>

                  {status === "error" && (
                    <p className="text-sm font-medium text-red-600" role="alert">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
                    {status === "sending" ? "Sending…" : "Submit Request"}
                  </button>
                </form>
              )}
            </div>

            {/* map */}
            <div
              ref={mapRef.ref}
              className={`relative min-h-[22rem] transition-all duration-1000 ease-out lg:min-h-full ${mapRef.visible ? "opacity-100" : "opacity-0"}`}
            >
              <iframe
                title="Rishvi Ltd location map"
                src={MAP_SRC}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur sm:left-6 sm:right-auto sm:max-w-xs">
                <p className="text-sm font-bold text-navy-900">Rishvi Ltd</p>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal-600" />
                    Suite 1, 1st Floor, 730 Romford Road, London E12 6BT
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-royal-600" />
                    <a href="tel:+442080503432" className="hover:text-royal-600">+44 20 8050 3432</a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-royal-600" />
                    <a href="mailto:info@rishvi.co.uk" className="hover:text-royal-600">info@rishvi.co.uk</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TalkToExperts;
