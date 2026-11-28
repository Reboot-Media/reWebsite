import { useEffect, useRef, useState } from 'react';
import { Arrow } from './roofers/PreQualForm.jsx';
import { formatPhone, isCity, isEmail, isFullName, isPhone } from './roofers/validate.js';
import { captureAttribution, getAttribution, initAnalytics, newEventId, postLead, trackEvent } from './roofers/tracking.js';

// Link-in-bio page for the Instagram "Field Notes" series. Uses the site's own
// brand tokens (roof-* neutrals + accent) so it matches rebootmedia.us. The
// form is short steps, one or two fields per screen with a step count, and the
// full checklist opens on the page right away. The request
// goes to /api/lead tagged FieldNotes so the owner can follow up by hand. It is
// never a qualified lead, so no ad conversion fires.

export const FIELD_NOTES_PATH = '/field-notes';


const CREW_OPTIONS = ['1 crew', '2 to 3 crews', '4 or more crews'];
const PAIN_OPTIONS = [
  'Calls and leads I can\'t get back to fast',
  'Estimates nobody follows up on',
  'Scheduling and confirming inspections',
  'I don\'t really know my numbers',
  'The slow months',
];

const CHECKLIST = [
  {
    group: 'Leads',
    items: [
      'Every new lead gets a text back within minutes, nights and weekends too.',
      'Missed calls get a text back automatically: "Sorry I missed you, I\'m up on a roof. What\'s going on with yours?"',
    ],
  },
  {
    group: 'Repairs',
    items: [
      'Your website and business profile say you take leak and repair calls all winter.',
      'Your marketing keeps running in the slow months, pointed at repairs and insurance work.',
    ],
  },
  {
    group: 'Estimates',
    items: [
      'Pull every estimate from the fall that didn\'t sign. Every one gets a follow-up before spring.',
      'Follow up on a schedule: a text on day 2, a call on day 5, and on day 10, "Should I close this out or keep it open?"',
    ],
  },
  {
    group: 'Calendar',
    items: ['Every inspection gets a confirmation text the day before: "Reply YES and we\'ll see you then."'],
  },
  {
    group: 'Numbers',
    items: ['Every Monday, look at four numbers: calls, inspections, signed jobs, and average job. Compare them to the same week last year.'],
  },
];

const TEXTS = [
  ['New lead', '"Hey [name], this is [you] with [company]. Got your request. What time tomorrow works to come take a look?"'],
  ['Missed call', '"Sorry I missed you, I\'m up on a roof. What\'s going on with yours?"'],
  ['Day before', '"Hey [name], confirming tomorrow at [time]. Reply YES and we\'ll see you then."'],
];

const initialFields = { fullName: '', company: '', city: '', email: '', phone: '', crews: '', pain: '', referral_code: '' };

// Two quick taps first (easy yes), then contact details two at a time.
const STEPS = [
  { kind: 'choice', name: 'crews', legend: 'How many crews do you run?', options: CREW_OPTIONS },
  { kind: 'choice', name: 'pain', legend: 'What slows your office down most?', options: PAIN_OPTIONS },
  { kind: 'fields', title: 'Who should we make this out to?', fields: ['fullName', 'company'] },
  { kind: 'fields', title: 'Where do you work, and where do we send it?', fields: ['city', 'email'] },
  { kind: 'fields', title: 'Want the 3 texts on your phone too?', fields: ['phone'], optional: true },
];

const FIELD_META = {
  fullName: { label: 'First and last name', autoComplete: 'name' },
  company: { label: 'Company name', autoComplete: 'organization' },
  city: { label: 'What city do you work in?', autoComplete: 'address-level2' },
  email: { label: 'Email', type: 'email', autoComplete: 'email' },
  phone: { label: 'Mobile phone (optional)', type: 'tel', autoComplete: 'tel' },
};

function check(name, f) {
  switch (name) {
    case 'fullName': return isFullName(f.fullName) ? null : 'Enter your first and last name.';
    case 'company': return f.company.trim() ? null : 'Enter your company name.';
    case 'city': return isCity(f.city) ? null : 'Enter the city you work in.';
    case 'email': return isEmail(f.email) ? null : 'Enter a valid email.';
    case 'phone': return !f.phone.trim() || isPhone(f.phone) ? null : 'Enter a 10-digit mobile number, or leave it blank.';
    case 'crews': return f.crews ? null : 'Pick one to keep going.';
    case 'pain': return f.pain ? null : 'Pick one to keep going.';
    default: return null;
  }
}

function stepErrors(step, f) {
  const names = step.kind === 'choice' ? [step.name] : step.fields;
  const e = {};
  names.forEach((n) => { const m = check(n, f); if (m) e[n] = m; });
  return e;
}

const AUTO_ADVANCE_MS = 320;

function Field({ id, name, value, onChange, error }) {
  const m = FIELD_META[name];
  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-2 block text-[15px] font-semibold text-roof-ink">{m.label}</label>
      <input
        id={id}
        name={name}
        type={m.type || 'text'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={m.autoComplete}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`min-h-[48px] w-full rounded-xl border bg-roof-surface px-4 py-3 text-[17px] text-roof-ink outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${error ? 'border-danger' : 'border-roof-border-strong'}`}
      />
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  );
}

function Choice({ name, legend, options, value, onChange, onPick, error }) {
  const pointer = useRef(false);
  return (
    <fieldset
      className="mb-6"
      aria-describedby={error ? `${name}-error` : undefined}
      onPointerDown={() => (pointer.current = true)}
      onKeyDown={() => (pointer.current = false)}
    >
      <legend className="mb-4 block text-xl font-semibold leading-snug text-roof-ink [text-wrap:balance]">{legend}</legend>
      <div className="flex flex-col gap-3">
        {options.map((o) => {
          const on = value === o;
          const id = `fn-${name}-${o.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
          return (
            <label
              key={o}
              htmlFor={id}
              className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border bg-roof-surface px-4 py-3 text-[17px] text-roof-ink transition-colors ${on ? 'border-accent ring-1 ring-accent' : 'border-roof-border-subtle'}`}
            >
              <input
                type="radio"
                id={id}
                name={name}
                value={o}
                checked={on}
                onChange={() => onChange(o)}
                onClick={() => { if (!pointer.current) return; pointer.current = false; onPick(o); }}
                className="h-5 w-5 shrink-0 accent-accent"
              />
              {o}
            </label>
          );
        })}
      </div>
      {error && <p id={`${name}-error`} className="mt-3 text-sm text-danger">{error}</p>}
    </fieldset>
  );
}

function StepCount({ step, total }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="mb-7">
      <div className="mb-2 flex items-baseline justify-between text-sm font-semibold">
        <span className="text-accent-dark">Step {step} of {total}</span>
        <span className="font-medium text-roof-muted">About 30 seconds</span>
      </div>
      <div
        role="progressbar"
        aria-label="Form progress"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={step}
        className="h-1.5 w-full overflow-hidden rounded-full bg-roof-border-subtle"
      >
        <div className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Wordmark() {
  return (
    <a href="/" className="flex items-center gap-2 whitespace-nowrap">
      <img src="/logo.png" alt="" className="h-7 w-7" />
      <span className="text-base font-bold tracking-tight text-roof-ink">Reboot Partners</span>
    </a>
  );
}

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';
const primaryBtn = `group inline-flex h-14 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] bg-accent px-5 text-[17px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-accent-dark active:scale-[0.96] motion-reduce:transition-none ${focus}`;
const backBtn = 'h-14 shrink-0 rounded-[14px] border border-roof-border-strong px-6 text-[17px] font-semibold text-roof-ink transition-[background-color,transform] duration-150 hover:bg-roof-paper active:scale-[0.96] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2';

function Checklist() {
  return (
    <div>
      <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-accent-dark">Field Notes 01</p>
      <h2 className="mt-2 text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-roof-ink md:text-[34px]">
        The winter pipeline checklist
      </h2>
      <p className="mt-3 text-[17px] leading-[1.6] text-roof-muted">
        Go down the list. Anything you can't check off is the first thing to fix before January.
      </p>
      <div className="mt-8 space-y-7">
        {CHECKLIST.map((g) => (
          <section key={g.group}>
            <h3 className="mb-3 text-[13px] font-bold uppercase tracking-[0.14em] text-roof-muted">{g.group}</h3>
            <ul className="space-y-3">
              {g.items.map((t) => (
                <li key={t} className="flex gap-3 text-[17px] leading-[1.55] text-roof-ink">
                  <span aria-hidden="true" className="mt-[3px] h-5 w-5 shrink-0 rounded border-2 border-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-10 rounded-2xl border border-accent-border bg-accent-bg p-6">
        <h3 className="text-[18px] font-bold text-roof-ink">3 texts you can copy today</h3>
        <dl className="mt-4 space-y-4">
          {TEXTS.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent-dark">{k}</dt>
              <dd className="mt-1 text-[17px] leading-[1.55] text-roof-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <button
        type="button"
        onClick={() => window.print()}
        className={`mt-8 h-12 rounded-xl bg-accent px-5 text-[16px] font-semibold text-white hover:bg-accent-dark print:hidden ${focus}`}
      >
        Print or save as PDF
      </button>
      <p className="mt-6 text-[16px] leading-[1.6] text-roof-muted">
        You focus on roofing. We handle everything else. Questions about any of this? DM us on Instagram and Kendall will answer personally.
      </p>
    </div>
  );
}

export default function FieldNotes() {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [sent, setSent] = useState(false);
  const [live, setLive] = useState('');
  const screenRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    document.title = 'Field Notes: The Winter Pipeline Checklist | Reboot Partners';
    captureAttribution();
    initAnalytics();
    trackEvent('field_notes_view');
    return () => clearTimeout(timer.current);
  }, []);

  // After a step change, move focus to the first input on the new screen so
  // phone keyboards and screen readers land in the right place.
  useEffect(() => {
    if (step === 0 && direction === 1) return;
    const el = screenRef.current?.querySelector('input:not([type=radio]), input[type=radio]:checked, input[type=radio]');
    el?.focus({ preventScroll: true });
  }, [step, direction]);

  const update = (name, value) => {
    setFields((f) => ({ ...f, [name]: name === 'phone' ? formatPhone(value) : value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const total = STEPS.length;
  const current = STEPS[step];

  const send = (f) => {
    const spam = f.referral_code.trim().length > 0;
    postLead({
      ...f,
      event_id: newEventId(),
      event_name: 'Lead',
      stage: 'field_notes',
      tags: spam ? ['FieldNotes', 'FieldNotes01', 'SpamSuspect'] : ['FieldNotes', 'FieldNotes01'],
      qualified: false,
      spam,
      page: 'field-notes',
      attribution: getAttribution(),
    });
    if (!spam) trackEvent('field_notes_submit');
    setSent(true);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const next = (f = fields) => {
    const e = stepErrors(current, f);
    setErrors(e);
    if (Object.keys(e).length) return;
    trackEvent('field_notes_step', { step: step + 1 });
    if (step === total - 1) return send(f);
    setDirection(1);
    setStep(step + 1);
    setLive(`Step ${step + 2} of ${total}.`);
  };

  const back = () => {
    clearTimeout(timer.current);
    setErrors({});
    setDirection(-1);
    setStep(step - 1);
    setLive(`Step ${step} of ${total}.`);
  };

  const pick = (name, value) => {
    const f = { ...fields, [name]: value };
    clearTimeout(timer.current);
    timer.current = setTimeout(() => next(f), AUTO_ADVANCE_MS);
  };

  const submit = (ev) => {
    ev.preventDefault();
    clearTimeout(timer.current);
    next();
  };

  const isLast = step === total - 1;
  const enter = step === 0 && direction > 0 ? '' : direction > 0 ? 'animate-question-in' : 'animate-question-back';

  return (
    <div className="min-h-screen overflow-x-hidden bg-roof-paper font-sans text-[17px] text-roof-ink antialiased">
      <header className="border-b border-roof-border-subtle bg-white/80 print:hidden">
        <div className="mx-auto flex min-h-[68px] max-w-[1040px] items-center px-4 md:px-8">
          <Wordmark />
        </div>
      </header>
      <main className="mx-auto max-w-[1040px] px-4 py-8 md:px-8 md:py-16">
        {sent ? (
          <div role="status" className="mx-auto max-w-[680px] rounded-[20px] bg-roof-surface p-6 ring-1 ring-roof-border-subtle md:p-10">
            <Checklist />
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-14">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-accent-dark">Field Notes 01 · Dry land</p>
              <h1 className="mt-3 text-[32px] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance] md:text-[50px]">
                The winter pipeline checklist
              </h1>
              <p className="mt-4 max-w-[38ch] text-[17px] leading-[1.6] text-roof-muted md:text-[18px]">
                Slow months aren't a weather problem. They're a pipeline problem. 8 checks and 3 texts we use to keep a roofing company busy through winter.
              </p>
            </div>
            <form onSubmit={submit} noValidate className="h-fit rounded-[20px] bg-roof-surface p-6 shadow-card ring-1 ring-roof-border-subtle md:p-8">
              <StepCount step={step + 1} total={total} />
              <div aria-live="polite" className="sr-only">{live}</div>
              <div key={step} ref={screenRef} className={`${enter} motion-reduce:animate-none`}>
                {current.kind === 'choice' ? (
                  <Choice
                    name={current.name}
                    legend={current.legend}
                    options={current.options}
                    value={fields[current.name]}
                    onChange={(v) => update(current.name, v)}
                    onPick={(v) => pick(current.name, v)}
                    error={errors[current.name]}
                  />
                ) : (
                  <>
                    <h2 className="mb-5 text-xl font-semibold leading-snug [text-wrap:balance]">{current.title}</h2>
                    {current.fields.map((n) => (
                      <Field key={n} id={`fn-${n}`} name={n} value={fields[n]} onChange={(v) => update(n, v)} error={errors[n]} />
                    ))}
                  </>
                )}
                <div className="flex gap-3">
                  {step > 0 && <button type="button" onClick={back} className={backBtn}>Back</button>}
                  <button type="submit" className={primaryBtn}>
                    {isLast ? 'See the checklist' : 'Continue'}
                    <Arrow />
                  </button>
                </div>
              </div>
              <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
                <label htmlFor="fn-referral_code">Referral code</label>
                <input id="fn-referral_code" name="referral_code" tabIndex={-1} autoComplete="off" value={fields.referral_code} onChange={(e) => update('referral_code', e.target.value)} />
              </div>
              {isLast && <p className="mt-3 text-sm text-roof-muted">It opens right here. No spam, no sales calls you didn't ask for.</p>}
            </form>
          </div>
        )}
      </main>
      <footer className="border-t border-roof-border-subtle bg-roof-surface print:hidden">
        <div className="mx-auto max-w-[1040px] px-4 py-8 text-sm text-roof-muted md:px-8">
          © {new Date().getFullYear()} Reboot Partners · <a href="/privacy.html" className="underline underline-offset-4">Privacy</a>
        </div>
      </footer>
    </div>
  );
}
