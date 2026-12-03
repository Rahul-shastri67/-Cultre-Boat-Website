import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast, Toaster } from 'sonner';
import { Loader2, CheckCircle2 } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import { useApi } from '../hooks/useApi';
import { api } from '../services/api';
import { SITE } from '../data/site';

const FALLBACK = {
  projectTypes: ['Brand Strategy', 'Social Media Marketing', 'Graphic Design', 'Photography & Styling', 'Content Development', 'PR Strategy', 'Affiliate Marketing', 'Collaboration or partnership', 'Something else'],
  budgets: ['Prefer to discuss', 'Under ₹50,000', '₹50,000 – ₹1,50,000', '₹1,50,000 – ₹5,00,000', '₹5,00,000+'],
};
const EMPTY = { name: '', email: '', company: '', projectType: '', budget: '', message: '', website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (!v.projectType) e.projectType = 'Please choose a project type.';
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
  return e;
}

function Field({ id, label, error, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-display text-sm font-semibold text-navy">{label}{required && <span className="text-coral" aria-hidden="true"> *</span>}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-[#c23a4b]">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const { data } = useApi(() => api.contactOptions(), []);
  const opts = data?.projectTypes ? data : FALLBACK;
  const [sp] = useSearchParams();
  const [v, setV] = useState({ ...EMPTY, projectType: sp.get('type') === 'collaboration' ? 'Collaboration or partnership' : '' });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null);

  const set = (k) => (e) => { setV((s) => ({ ...s, [k]: e.target.value })); if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined })); };
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined });

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) { toast.error('Please fix the highlighted fields.'); document.getElementById(Object.keys(errs)[0])?.focus(); return; }
    setSending(true);
    try {
      const res = await api.sendContact(v);
      setDone(res.message);
      toast.success(res.message);
      setV(EMPTY);
    } catch (err) {
      if (err.errors) setErrors(err.errors);
      toast.error(err.message);
    } finally { setSending(false); }
  }

  return (
    <>
      <Toaster position="top-center" richColors closeButton />
      <Seo title="Contact" path="/contact" description="Tell Cultre Boat about your brand and your next project." />
      <PageHero kicker="Contact" title="Tell us your story." intro="Share a few details about your brand and what you’d like to make. We read every message." />
      <section className="sec-sm bg-ivory">
        <div className="wrap grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          {done ? (
            <div role="status" className="self-start rounded-card bg-white p-10">
              <CheckCircle2 className="h-10 w-10 text-coral" />
              <h2 className="t-2 mt-4 text-navy">{done}</h2>
              <button className="btn btn-coral mt-6" onClick={() => setDone(null)}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" required error={errors.name}><input id="name" className="field" autoComplete="name" value={v.name} onChange={set('name')} {...aria('name')} /></Field>
              <Field id="email" label="Email" required error={errors.email}><input id="email" type="email" className="field" autoComplete="email" value={v.email} onChange={set('email')} {...aria('email')} /></Field>
              <Field id="company" label="Company"><input id="company" className="field" autoComplete="organization" value={v.company} onChange={set('company')} /></Field>
              <Field id="projectType" label="Project type" required error={errors.projectType}>
                <select id="projectType" className="field" value={v.projectType} onChange={set('projectType')} {...aria('projectType')}>
                  <option value="">Choose one</option>{opts.projectTypes.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2"><Field id="budget" label="Budget" error={errors.budget}>
                <select id="budget" className="field" value={v.budget} onChange={set('budget')}>
                  <option value="">Choose one</option>{opts.budgets.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field></div>
              <div className="sm:col-span-2"><Field id="message" label="Project description" required error={errors.message}>
                <textarea id="message" rows={6} className="field" value={v.message} onChange={set('message')} {...aria('message')} />
              </Field></div>
              {/* Honeypot: hidden from people and screen readers, bots tend to fill it. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} /></label>
              </div>
              <div className="sm:col-span-2">
                <button type="submit" disabled={sending} className="btn btn-coral w-full disabled:opacity-60 sm:w-auto">
                  {sending ? <><Loader2 className="h-4 w-4 animate-spin" />Sending…</> : 'Send message'}
                </button>
              </div>
            </form>
          )}
          <aside className="self-start">
            <h2 className="font-display text-lg font-bold text-navy">Prefer to write directly?</h2>
            <a href={`mailto:${SITE.email}`} className="mt-2 inline-block break-all font-display text-xl font-bold text-coral-deep underline-offset-4 hover:underline">{SITE.email}</a>
            <p className="mt-6 text-navy/80">{SITE.location}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
