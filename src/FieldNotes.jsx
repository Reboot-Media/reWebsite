import { useEffect, useRef, useState } from 'react';
import { Arrow } from './roofers/PreQualForm.jsx';
import { formatPhone, isCity, isEmail, isFullName, isPhone } from './roofers/validate.js';
import { captureAttribution, getAttribution, initAnalytics, newEventId, postLead, trackEvent } from './roofers/tracking.js';

// Link-in-bio page for the Instagram "Field Notes" series. Reboot Partners
// company brand (rp-* tokens: violet-black ink, warm white, logo purple), NOT the Reboot
// Media site look. The top is the same title card as the reel cover so the tap
// from Instagram lands on what they just saw. The form is short numbered
// steps, one or two fields per screen, and the checklist opens right here. The request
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

const focus = 'outline-none focus-visible:ring-2 focus-visible:ring-rp-purple focus-visible:ring-offset-2 focus-visible:ring-offset-rp-card';
const pad2 = (n) => String(n).padStart(2, '0');

function Field({ id, name, value, onChange, error }) {
  const m = FIELD_META[name];
  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-2 block text-[15px] font-semibold text-rp-ink">{m.label}</label>
      <input
        id={id}
        name={name}
        type={m.type || 'text'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={m.autoComplete}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`min-h-[52px] w-full rounded-[4px] border bg-white px-4 py-3 text-[17px] text-rp-ink ${focus} ${error ? 'border-rp-danger' : 'border-rp-line'}`}
      />
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-rp-danger">{error}</p>}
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
      <legend className="mb-5 block text-[22px] font-bold leading-[1.2] tracking-[-0.01em] text-rp-ink [text-wrap:balance]">{legend}</legend>
      <div className="flex flex-col gap-2.5">
        {options.map((o) => {
          const on = value === o;
          const id = `fn-${name}-${o.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
          return (
            <label
              key={o}
              htmlFor={id}
              className={`flex min-h-[54px] cursor-pointer items-center gap-3 rounded-[4px] border px-4 py-3 text-[17px] transition-colors duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-rp-purple has-[:focus-visible]:ring-offset-2 ${on ? 'border-rp-purple-deep bg-rp-purple-deep text-white' : 'border-rp-stone bg-white text-rp-ink hover:border-rp-line'}`}
            >
              <input
                type="radio"
                id={id}
                name={name}
                value={o}
                checked={on}
                onChange={() => onChange(o)}
                onClick={() => { if (!pointer.current) return; pointer.current = false; onPick(o); }}
                className="sr-only"
              />
              {/* Visible dot so the choice never rests on color alone. */}
              <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? 'border-white' : 'border-rp-line'}`}>
                {on && <span className="h-2.5 w-2.5 rounded-full bg-white" />}
              </span>
              {o}
            </label>
          );
        })}
      </div>
      {error && <p id={`${name}-error`} className="mt-3 text-sm text-rp-danger">{error}</p>}
    </fieldset>
  );
}

// "02 / 05" in the same numbering as FIELD NOTES 01, over five segments.
function StepCount({ step, total }) {
  return (
    <div className="mb-7">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-rp-purple-deep tabular-nums">
          Step {pad2(step)} <span className="text-rp-muted">/ {pad2(total)}</span>
        </span>
        <span className="text-[13px] text-rp-muted">About 30 seconds</span>
      </div>
      <div role="progressbar" aria-label="Form progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step} className="flex gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${i < step ? 'bg-rp-purple' : 'bg-rp-stone'}`} />
        ))}
      </div>
    </div>
  );
}

function Wordmark() {
  return (
    <a href="/" className={`flex items-center gap-3 whitespace-nowrap text-rp-paper ${focus} focus-visible:ring-offset-rp-ink-deep`}>
      <img src="/logo.png" alt="" className="h-7 w-7" />
      <span className="text-[14px] font-bold uppercase tracking-[0.22em]">Reboot Partners</span>
    </a>
  );
}

// Top of the page = the reel cover, set in the website's editorial style
// (Notion "Website Design": Palantir / Shore Capital / NewSpring refs):
// violet-black ink, hairline rules, big restrained type, no effects.
const STATS = [['08', 'Checks'], ['03', 'Texts to copy'], ['30s', 'To get it']];

function TitleCard({ compact = false }) {
  return (
    <section className="bg-rp-ink-deep text-rp-paper print:bg-white print:text-black">
      <div className="mx-auto max-w-[1120px] px-5 md:px-10">
        <div className="flex min-h-[64px] items-center justify-between border-b border-white/15 print:hidden">
          <Wordmark />
          <span className="hidden text-[12px] font-medium uppercase tracking-[0.2em] text-rp-mist sm:inline">Field Notes · No. 01</span>
        </div>
        <div className={compact ? 'pb-12 pt-10 md:pb-16' : 'pb-20 pt-8 md:pb-40 md:pt-20'}>
          <div className="max-w-[540px]">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-rp-purple-light">
              <span aria-hidden="true" className="h-px w-8 bg-rp-purple" />Field Notes 01
            </p>
            <h1 className={`mt-5 font-medium leading-[0.95] tracking-[-0.045em] ${compact ? 'text-[48px] md:text-[72px]' : 'text-[60px] md:text-[96px]'}`}>
              Dry land.
            </h1>
            <p className="mt-6 text-[19px] font-medium leading-snug text-rp-paper md:text-[22px]">The winter pipeline checklist.</p>
            <p className="mt-3 max-w-[40ch] text-[16px] leading-[1.6] text-rp-mist md:text-[17px]">
              {compact
                ? 'Go down the list. Anything you can\'t check off is the first thing to fix before January.'
                : 'What we run so a roofing company stays busy when the weather won\'t.'}
            </p>
            {!compact && (
              <dl className="mt-10 hidden max-w-[460px] md:grid grid-cols-3 border-t border-white/15">
                {STATS.map(([n, l], i) => (
                  <div key={l} className={`pt-4 ${i ? 'border-l border-white/15 pl-4' : 'pr-4'}`}>
                    <dt className="sr-only">{l}</dt>
                    <dd className="text-[28px] font-medium leading-none tracking-[-0.03em] tabular-nums md:text-[34px]">{n}</dd>
                    <dd className="mt-2 text-[12px] uppercase tracking-[0.14em] text-rp-mist">{l}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Checklist() {
  return (
    <div>
      <div className="space-y-8">
        {CHECKLIST.map((g, gi) => (
          <section key={g.group}>
            <h2 className="mb-4 flex items-baseline gap-3 border-b border-rp-stone pb-3 text-[13px] font-bold uppercase tracking-[0.18em] text-rp-ink">
              <span className="tabular-nums text-rp-purple-deep">{pad2(gi + 1)}</span>{g.group}
            </h2>
            <ul className="space-y-4">
              {g.items.map((t) => (
                <li key={t} className="flex gap-3.5 text-[17px] leading-[1.55] text-rp-ink">
                  <span aria-hidden="true" className="mt-[3px] h-[18px] w-[18px] shrink-0 rounded-[4px] border-2 border-rp-purple" />
                  {t}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-12 rounded-[6px] bg-rp-ink-deep p-6 text-rp-paper md:p-8">
        <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-rp-purple-light">Copy these today</p>
        <h2 className="mt-2 text-[22px] font-bold">3 texts that do the follow-up for you</h2>
        <dl className="mt-6 space-y-5">
          {TEXTS.map(([k, v]) => (
            <div key={k} className="border-l-2 border-rp-purple pl-4">
              <dt className="text-[13px] font-semibold uppercase tracking-[0.14em] text-rp-mist">{k}</dt>
              <dd className="mt-1.5 text-[17px] leading-[1.55]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <button
        type="button"
        onClick={() => window.print()}
        className={`mt-8 h-12 rounded-[4px] border border-rp-purple-deep px-5 text-[16px] font-semibold text-rp-purple-deep transition-colors hover:bg-rp-purple-deep hover:text-white print:hidden ${focus}`}
      >
        Print or save as PDF
      </button>
      <p className="mt-8 border-t border-rp-stone pt-6 text-[16px] leading-[1.6] text-rp-muted">
        <span className="font-semibold text-rp-ink">You focus on roofing. We handle everything else.</span> Questions about any of this? DM us on Instagram and Kendall will answer personally.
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

  // After a step change, move focus into the new screen so phone keyboards
  // and screen readers land in the right place.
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
  const primaryBtn = `group inline-flex h-14 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-rp-purple-deep px-5 text-[17px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-rp-purple-darker active:scale-[0.97] motion-reduce:transition-none ${focus}`;
  const backBtn = `h-14 shrink-0 rounded-[4px] border border-rp-line px-6 text-[17px] font-semibold text-rp-ink transition-[background-color,transform] duration-150 hover:bg-rp-paper active:scale-[0.97] motion-reduce:transition-none ${focus}`;

  return (
    <div className="min-h-screen overflow-x-hidden bg-rp-paper font-sans text-[17px] text-rp-ink antialiased">
      <TitleCard compact={sent} />
      <main className="mx-auto max-w-[1120px] px-5 pb-16 md:px-10">
        {sent ? (
          <div role="status" className="relative -mt-6 mx-auto max-w-[680px] rounded-[6px] border border-rp-stone bg-rp-card p-6 shadow-[0_24px_48px_-32px_rgba(14,24,48,0.45)] md:p-10">
            <Checklist />
          </div>
        ) : (
          <form
            onSubmit={submit}
            noValidate
            className="relative -mt-14 ml-auto max-w-[500px] rounded-[6px] border border-rp-stone bg-rp-card p-6 shadow-[0_24px_48px_-32px_rgba(14,24,48,0.55)] md:-mt-24 md:mr-0 md:p-9 lg:-mt-[440px]"
          >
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
                  <h2 className="mb-5 text-[22px] font-bold leading-[1.2] tracking-[-0.01em] [text-wrap:balance]">{current.title}</h2>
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
            <p className="mt-4 text-sm text-rp-muted">{isLast ? 'It opens right here. No spam, no sales calls you didn\'t ask for.' : 'Free. The checklist opens on this page.'}</p>
          </form>
        )}
      </main>
      <footer className="border-t border-rp-stone print:hidden">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-2 px-5 py-8 md:px-10 text-sm text-rp-muted md:px-8">
          <span>© {new Date().getFullYear()} Reboot Partners · <a href="/privacy.html" className={`underline underline-offset-4 ${focus}`}>Privacy</a></span>
          <span className="font-medium text-rp-ink">You focus on roofing. We handle everything else.</span>
        </div>
      </footer>
    </div>
  );
}
