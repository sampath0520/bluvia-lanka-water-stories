import { useMemo, useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";

import { contact } from "@/data/site";

const customerTypes = ["Home", "Hotel", "Restaurant", "Office", "Factory", "Bottled Water", "Other"];
type Errors = Record<string, string>;

export function ContactPage() {
  const [errors, setErrors] = useState<Errors>({});
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const validate = (data: FormData) => {
    const next: Errors = {};
    if (!String(data.get("name") || "").trim()) next.name = "Please enter your full name.";
    const phone = String(data.get("phone") || "").trim();
    if (!phone) next.phone = "Please enter your phone number.";
    else if (!/^\+?[\d\s-]{9,16}$/.test(phone)) next.phone = "Enter a valid Sri Lankan or international phone number.";
    if (!String(data.get("location") || "").trim()) next.location = "Please enter your location or district.";
    if (!String(data.get("customerType") || "")) next.customerType = "Please select a customer type.";
    if (!String(data.get("message") || "").trim()) next.message = "Tell us a little about your requirements.";
    if (data.get("consent") !== "on") next.consent = "Please consent to being contacted about this request.";
    const email = String(data.get("email") || "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    return next;
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next = validate(data);
    setErrors(next);
    setWhatsappUrl("");
    if (Object.keys(next).length) return;
    const message = [
      "Hello Natural Lanka Water Solutions, I would like to request a consultation.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      data.get("email") ? `Email: ${data.get("email")}` : "",
      `Location: ${data.get("location")}`,
      `Customer type: ${data.get("customerType")}`,
      data.get("capacity") ? `Required capacity: ${data.get("capacity")}` : "",
      `Requirements: ${data.get("message")}`,
    ].filter(Boolean).join("\n");
    setWhatsappUrl(`https://wa.me/94706202320?text=${encodeURIComponent(message)}`);
  };

  const fieldError = (name: string) => errors[name] ? <p className="mt-1.5 text-xs text-destructive" role="alert">{errors[name]}</p> : null;
  const inputClass = (name: string) => `form-field ${errors[name] ? "border-destructive" : ""}`;

  return (
    <main>
      <section className="dark-section relative overflow-hidden pb-16 pt-32 lg:pb-24 lg:pt-40"><div className="water-orb absolute -right-32 top-0 size-[34rem]" /><div className="section-shell relative"><span className="eyebrow">CONTACT & QUOTATION</span><h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.04] tracking-[-0.055em] text-on-dark sm:text-6xl">Let’s find your water solution.</h1><p className="mt-6 max-w-2xl text-sm leading-7 text-on-dark-muted sm:text-base">Tell us about your application, location and capacity requirements. You can prepare your request here, then send it directly through WhatsApp.</p></div></section>
      <section className="bg-ice py-16 lg:py-24"><div className="section-shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16"><aside><span className="eyebrow eyebrow-dark">SPEAK WITH OUR TEAM</span><h2 className="mt-5 text-3xl font-extrabold tracking-tight">A clear conversation starts here.</h2><p className="mt-5 text-sm leading-7 text-slate">For immediate assistance, call us. For a detailed quotation, complete the form and review your request before sending it in WhatsApp.</p><div className="mt-8 space-y-4"><a href={contact.phoneHref} className="flex items-center gap-4 rounded-lg bg-card p-5 shadow-elegant"><span className="grid size-11 place-items-center rounded-full bg-navy text-aqua"><Phone className="size-5" /></span><span><span className="block text-xs text-slate">Call Natural Lanka</span><span className="mt-1 block font-bold">{contact.phoneDisplay}</span></span></a><a href={contact.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-lg bg-card p-5 shadow-elegant"><span className="grid size-11 place-items-center rounded-full bg-navy text-aqua"><MessageCircle className="size-5" /></span><span><span className="block text-xs text-slate">Direct message</span><span className="mt-1 block font-bold">WhatsApp our team</span></span></a></div></aside>
        <form onSubmit={submit} noValidate className="rounded-xl border border-border bg-card p-5 shadow-elegant sm:p-8"><div className="grid gap-5 sm:grid-cols-2">
          <label className="text-xs font-bold">Full name *<input name="name" autoComplete="name" className={`${inputClass("name")} mt-2`} aria-invalid={Boolean(errors.name)} />{fieldError("name")}</label>
          <label className="text-xs font-bold">Phone number *<input name="phone" type="tel" autoComplete="tel" placeholder="070 620 2320" className={`${inputClass("phone")} mt-2`} aria-invalid={Boolean(errors.phone)} />{fieldError("phone")}</label>
          <label className="text-xs font-bold">Email (optional)<input name="email" type="email" autoComplete="email" className={`${inputClass("email")} mt-2`} aria-invalid={Boolean(errors.email)} />{fieldError("email")}</label>
          <label className="text-xs font-bold">Location / district *<input name="location" autoComplete="address-level2" className={`${inputClass("location")} mt-2`} aria-invalid={Boolean(errors.location)} />{fieldError("location")}</label>
          <label className="text-xs font-bold">Customer type *<select name="customerType" defaultValue="" className={`${inputClass("customerType")} mt-2`} aria-invalid={Boolean(errors.customerType)}><option value="" disabled>Select customer type</option>{customerTypes.map((type) => <option key={type}>{type}</option>)}</select>{fieldError("customerType")}</label>
          <label className="text-xs font-bold">Required capacity (optional)<input name="capacity" placeholder="For example, 500 LPD" className="form-field mt-2" /></label>
          <label className="text-xs font-bold sm:col-span-2">Message / requirements *<textarea name="message" rows={5} className={`${inputClass("message")} mt-2 resize-y`} aria-invalid={Boolean(errors.message)} />{fieldError("message")}</label>
        </div><label className="mt-5 flex items-start gap-3 text-xs leading-5 text-slate"><input name="consent" type="checkbox" className="mt-1 size-4 accent-[var(--aqua)]" />I consent to Natural Lanka Water Solutions contacting me about this request.</label>{fieldError("consent")}
        <div className="mt-7"><button type="submit" className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-primary px-6 text-sm font-bold text-primary-foreground shadow-aqua transition-colors hover:bg-aqua-bright sm:w-auto">Request a Consultation</button><p className="mt-3 text-xs leading-5 text-slate">Nothing is sent automatically. Your validated request will be prepared for WhatsApp.</p></div>
        {whatsappUrl ? <div className="mt-6 rounded-lg border border-aqua/40 bg-ice p-5" role="status"><div className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ocean" /><div><p className="text-sm font-bold">Your request is ready.</p><p className="mt-1 text-xs leading-5 text-slate">Nothing has been sent yet. Continue to WhatsApp to review and send it.</p><a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-navy px-5 text-xs font-bold text-on-dark"><MessageCircle className="size-4 text-aqua" />Continue in WhatsApp</a></div></div></div> : null}
        </form></div></section>
    </main>
  );
}
