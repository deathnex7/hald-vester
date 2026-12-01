import { CheckCircle2, Info, Loader2 } from 'lucide-react';
import { useState } from 'react';
import type { InquiryFormData, ProjectTypology } from '../types/architecture';

interface InquirePageProps {
  initialTypology?: string;
}

const TYPOLOGY_OPTIONS: ProjectTypology[] = [
  'Residential',
  'Cultural',
  'Hospitality',
  'Workspace',
];

const AREA_BANDS = [
  'Under 250 m² (Interior / Pavilion)',
  '250 – 600 m² (Private Residence)',
  '600 – 2,000 m² (Hospitality / Cultural)',
  'Over 2,000 m² (Institutional / Civic)',
];

const BUDGET_BANDS = [
  'EUR 400k – 850k',
  'EUR 850k – 2.0M',
  'EUR 2.0M – 5.0M',
  'EUR 5.0M+',
];

const TIMELINES = [
  'Immediate feasibility study (Q1–Q2)',
  'Planning within 6–12 months',
  'Long-horizon / site acquisition stage',
];

interface FieldErrors {
  fullName?: string;
  email?: string;
  siteLocation?: string;
  brief?: string;
}

function isValidTypology(value?: string): value is ProjectTypology {
  return TYPOLOGY_OPTIONS.includes(value as ProjectTypology);
}

export function InquirePage({ initialTypology }: InquirePageProps) {
  const [form, setForm] = useState<InquiryFormData>({
    fullName: '',
    organization: '',
    email: '',
    typology: isValidTypology(initialTypology) ? initialTypology : 'Residential',
    siteLocation: '',
    areaBand: AREA_BANDS[1],
    budgetBand: BUDGET_BANDS[1],
    targetTimeline: TIMELINES[1],
    brief: '',
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (form.siteLocation.trim().length < 2) {
      next.siteLocation = 'Specify the project city, region, or site context.';
    }
    if (form.brief.trim().length < 20) {
      next.brief = 'Share a concise scope summary (minimum 20 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const refCode = `HV-${String(Math.floor(1000 + Math.random() * 9000))}`;
      setSubmitting(false);
      setSubmittedRef(refCode);
    }, 550);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      fullName: '',
      organization: '',
      email: '',
      siteLocation: '',
      brief: '',
    }));
  };

  return (
    <div className="mx-auto max-w-[1440px] px-6 pt-28 pb-24 md:px-10 md:pt-36">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Studio Correspondence Column */}
        <div className="lg:col-span-5">
          <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Commission Inquiry</p>
          <h1 className="mt-3 font-serif-display text-4xl leading-[1.06] md:text-5xl">
            Initiate an architectural review
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
            Share preliminary site context, typology, gross area, and anticipated budget band.
            Partners Freja Hald and Kaspar Vester review all residential, cultural, and hospitality
            briefs directly.
          </p>

          <div className="mt-10 space-y-6 border-t hairline-border pt-8 text-sm">
            <div>
              <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Copenhagen Atelier</p>
              <p className="mt-1 font-medium">Bredgade 45, 2. sal · 1260 København K</p>
            </div>
            <div>
              <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Zurich Atelier</p>
              <p className="mt-1 font-medium">Talstrasse 82 · 8001 Zürich</p>
            </div>
            <div className="flex items-start gap-2.5 rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <Info size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[var(--accent-bronze)]" />
              <span>
                <strong>Portfolio Simulation Notice:</strong> This inquiry workflow validates scope
                and displays a local confirmation summary for demonstration purposes. No external
                email, CRM submission, or data transmission occurs.
              </span>
            </div>
          </div>
        </div>

        {/* Form or Confirmation Column */}
        <div className="lg:col-span-7">
          {submittedRef ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-8 md:p-10"
            >
              <div className="flex items-center gap-3 text-[var(--accent-bronze)]">
                <CheckCircle2 size={22} strokeWidth={1.5} />
                <span className="font-mono-tech text-xs uppercase tracking-wider">
                  Simulated Inquiry Logged · {submittedRef}
                </span>
              </div>

              <h2 className="mt-4 font-serif-display text-3xl">
                Brief prepared for studio review
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                This is a simulated confirmation state inside an independent portfolio concept—no
                real message was transmitted and no personal data was stored remotely.
              </p>

              <dl className="mt-6 divide-y hairline-border border-y hairline-border text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[var(--ink-muted)]">Contact</dt>
                  <dd className="text-right font-medium">{form.fullName}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[var(--ink-muted)]">Typology &amp; Site</dt>
                  <dd className="text-right font-medium">
                    {form.typology} · {form.siteLocation}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[var(--ink-muted)]">Gross Area</dt>
                  <dd className="text-right font-mono-tech text-xs">{form.areaBand}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[var(--ink-muted)]">Budget Band</dt>
                  <dd className="text-right font-mono-tech text-xs">{form.budgetBand}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[var(--ink-muted)]">Target Horizon</dt>
                  <dd className="text-right">{form.targetTimeline}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={resetForm}
                className="mt-8 inline-flex h-10 items-center rounded-[4px] border hairline-border px-5 text-sm font-medium transition-colors hover:bg-[var(--surface-sand)]"
              >
                Prepare another brief
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-6 md:p-10"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-name" className="block text-sm font-medium">
                    Full Name <span className="text-[var(--accent-bronze)]">*</span>
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Astrid Lindholm"
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-2 h-11 w-full rounded-[4px] border hairline-border bg-[var(--surface-paper)] px-3.5 text-sm"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#BA3F32]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-org" className="block text-sm font-medium">
                    Organization / Foundation
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="Private patron or institution"
                    className="mt-2 h-11 w-full rounded-[4px] border hairline-border bg-[var(--surface-paper)] px-3.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-email" className="block text-sm font-medium">
                    Email Address <span className="text-[var(--accent-bronze)]">*</span>
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@domain.example"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 h-11 w-full rounded-[4px] border hairline-border bg-[var(--surface-paper)] px-3.5 text-sm"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#BA3F32]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-location" className="block text-sm font-medium">
                    Site Location <span className="text-[var(--accent-bronze)]">*</span>
                  </label>
                  <input
                    id="inq-location"
                    type="text"
                    required
                    value={form.siteLocation}
                    onChange={(e) => setForm({ ...form, siteLocation: e.target.value })}
                    placeholder="e.g. Aarhus, Graubünden, Kyoto"
                    aria-invalid={Boolean(errors.siteLocation)}
                    className="mt-2 h-11 w-full rounded-[4px] border hairline-border bg-[var(--surface-paper)] px-3.5 text-sm"
                  />
                  {errors.siteLocation && (
                    <p className="mt-1.5 text-xs text-[#BA3F32]">{errors.siteLocation}</p>
                  )}
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium">Project Typology</span>
                <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {TYPOLOGY_OPTIONS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, typology: t })}
                      aria-pressed={form.typology === t}
                      className={`h-10 rounded-[4px] border text-sm transition-colors ${
                        form.typology === t
                          ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--surface-paper)]'
                          : 'hairline-border bg-[var(--surface-paper)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-area" className="block text-sm font-medium">
                    Estimated Gross Area
                  </label>
                  <select
                    id="inq-area"
                    value={form.areaBand}
                    onChange={(e) => setForm({ ...form, areaBand: e.target.value })}
                    className="mt-2 h-11 w-full rounded-[4px] border hairline-border bg-[var(--surface-paper)] px-3 text-sm"
                  >
                    {AREA_BANDS.map((band) => (
                      <option key={band} value={band}>
                        {band}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-budget" className="block text-sm font-medium">
                    Construction Budget Band
                  </label>
                  <select
                    id="inq-budget"
                    value={form.budgetBand}
                    onChange={(e) => setForm({ ...form, budgetBand: e.target.value })}
                    className="mt-2 h-11 w-full rounded-[4px] border hairline-border bg-[var(--surface-paper)] px-3 text-sm"
                  >
                    {BUDGET_BANDS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="inq-timeline" className="block text-sm font-medium">
                  Project Horizon
                </label>
                <select
                  id="inq-timeline"
                  value={form.targetTimeline}
                  onChange={(e) => setForm({ ...form, targetTimeline: e.target.value })}
                  className="mt-2 h-11 w-full rounded-[4px] border hairline-border bg-[var(--surface-paper)] px-3 text-sm"
                >
                  {TIMELINES.map((tl) => (
                    <option key={tl} value={tl}>
                      {tl}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="inq-brief" className="block text-sm font-medium">
                  Spatial Brief &amp; Site Notes <span className="text-[var(--accent-bronze)]">*</span>
                </label>
                <textarea
                  id="inq-brief"
                  rows={4}
                  required
                  value={form.brief}
                  onChange={(e) => setForm({ ...form, brief: e.target.value })}
                  placeholder="Describe existing structures, site topography, program ambitions, or material priorities..."
                  aria-invalid={Boolean(errors.brief)}
                  className="mt-2 w-full rounded-[4px] border hairline-border bg-[var(--surface-paper)] p-3.5 text-sm leading-relaxed"
                />
                {errors.brief && (
                  <p className="mt-1.5 text-xs text-[#BA3F32]">{errors.brief}</p>
                )}
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t hairline-border pt-6 sm:flex-row sm:items-center">
                <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  Demo-only validation · No external submission
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-[var(--ink-primary)] px-6 text-sm font-medium text-[var(--surface-paper)] transition-opacity hover:opacity-85 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} strokeWidth={1.5} className="animate-spin" />
                      Validating brief...
                    </>
                  ) : (
                    'Submit project inquiry (Simulated)'
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
