import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Ticket } from '../../components/Ticket';
import { Wordmark } from '../../components/Wordmark';
import { CheckIcon, ClockIcon } from '../admin/icons';
import { es } from '../../i18n/es';

/** Turnea's WhatsApp number in international format, digits only (e.g. 5076XXXXXXX). */
const WHATSAPP_NUMBER = '50763259635';

const t = es.landing;

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.whatsappMessage)}`;

const primaryButton =
  'inline-flex min-h-12 items-center justify-center rounded-btn bg-primary px-6 text-lg font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-hover';

function TrialLink({ className = '' }: { className?: string }) {
  return (
    <a href="#contacto" className={`${primaryButton} ${className}`}>
      {t.trial}
    </a>
  );
}

export function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <Wordmark className="text-2xl sm:text-3xl" />
        <nav aria-label={es.app.name} className="flex items-center gap-1 sm:gap-3">
          <Link
            to="/login"
            className="inline-flex min-h-11 items-center px-3 font-semibold text-primary underline-offset-4 hover:underline"
          >
            {t.navLogin}
          </Link>
          <a
            href="#contacto"
            className="inline-flex min-h-11 items-center rounded-btn bg-primary px-4 font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
          >
            {t.trial}
          </a>
        </nav>
      </header>

      <main>
        <Hero />
        <Plans />
        <Steps />
        <Faq />
        <FinalCta />
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:px-8">
          <p>
            <span>
              © {new Date().getFullYear()} {t.copyright}
            </span>
            <span className="ml-4">{t.madeIn}</span>
          </p>
          <p>{t.pricesNote}</p>
        </div>
      </footer>
    </div>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:pb-24 lg:pt-16">
      <div>
        <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">
          {t.heroTitle}
        </h1>
        <p className="mt-5 max-w-lg text-lg text-muted-foreground sm:text-xl">{t.heroSub}</p>
        <TrialLink className="mt-8 w-full sm:w-auto" />
      </div>
      {/* What the patient gets when they book. Decorative: the text above says it. */}
      <div aria-hidden="true" className="mx-auto w-full max-w-xs">
        <Ticket
          className="-rotate-3"
          heading={es.app.sampleClinic}
          time="9:00 a. m."
          date={es.app.sampleDate}
          rows={[
            { label: es.booking.service, value: es.app.sampleService },
            { label: es.booking.doctor, value: es.app.sampleDoctor },
          ]}
        />
      </div>
    </section>
  );
}

function Plans() {
  const [yearly, setYearly] = useState(false);

  return (
    <section aria-labelledby="plan-title" className="bg-primary-soft">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-20">
        <article className="rounded-sheet bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="plan-title" className="font-display text-4xl font-extrabold tracking-tight">
              <span className="sr-only">{t.planTitle} </span>
              {t.planName}
            </h2>
            <span className="rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary">
              {t.founderBadge}
            </span>
          </div>

          <div
            role="group"
            aria-label={t.billingLabel}
            className="mt-6 inline-flex rounded-btn border border-input p-1"
          >
            {[
              [false, t.monthly],
              [true, t.yearly],
            ].map(([value, label]) => (
              <button
                key={String(value)}
                type="button"
                aria-pressed={yearly === value}
                onClick={() => setYearly(value as boolean)}
                className={`min-h-10 cursor-pointer rounded-[4px] px-4 font-semibold transition-colors duration-150 ${
                  yearly === value
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:text-primary'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="mt-5">
            <p className="flex items-baseline gap-1">
              <span className="font-display text-6xl font-extrabold tabular-nums tracking-tight">
                {yearly ? t.priceYearlyPerMonth : t.priceMonthly}
              </span>
              <span className="text-xl font-semibold text-muted-foreground">{t.perMonth}</span>
            </p>
            <p className="mt-1 font-semibold">{yearly ? t.yearlyNote : t.monthlyNote}</p>
          </div>
          <p className="mt-2 text-muted-foreground">{t.founderNote}</p>

          <h3 className="mt-6 font-semibold">{t.featuresLabel}</h3>
          <ul className="mt-2 space-y-2">
            {t.features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <TrialLink className="mt-8 w-full" />
        </article>

        <aside aria-labelledby="soon-title" className="rounded-sheet bg-muted p-6 sm:p-8">
          <h2 id="soon-title" className="font-display text-3xl font-extrabold tracking-tight">
            {t.soonTitle}
          </h2>
          <p className="mt-1 text-muted-foreground">{t.soonHint}</p>
          <ul className="mt-5 space-y-3 text-muted-foreground">
            {t.soon.map((item) => (
              <li key={item} className="flex gap-3">
                <ClockIcon className="mt-0.5 h-5 w-5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section
      aria-labelledby="steps-title"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20"
    >
      <h2 id="steps-title" className="font-display text-4xl font-extrabold tracking-tight">
        {t.stepsTitle}
      </h2>
      <ol className="mt-8 grid gap-8 md:grid-cols-3">
        {t.steps.map((step, index) => (
          <li key={step.title} className="border-t-4 border-primary pt-4">
            <span className="font-display text-5xl font-extrabold text-primary" aria-hidden="true">
              {index + 1}
            </span>
            <h3 className="mt-1 text-xl font-semibold">
              <span className="sr-only">{index + 1}. </span>
              {step.title}
            </h3>
            <p className="mt-1 text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  return (
    <section aria-labelledby="faq-title" className="border-t border-border">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-20">
        <h2 id="faq-title" className="font-display text-4xl font-extrabold tracking-tight">
          {t.faqTitle}
        </h2>
        <div className="sheet mt-8 divide-y divide-border">
          {t.faq.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="text-2xl leading-none text-primary transition-transform duration-150 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contacto" aria-labelledby="contact-title" className="scroll-mt-4 bg-primary">
      <div className="mx-auto max-w-6xl px-5 py-16 text-primary-foreground sm:px-8 lg:py-20">
        <h2
          id="contact-title"
          className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl"
        >
          {t.ctaTitle}
        </h2>
        <p className="mt-3 max-w-lg text-lg text-primary-foreground/90">{t.ctaText}</p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-btn bg-card px-6 text-lg font-semibold text-primary transition-colors duration-150 hover:bg-primary-soft sm:w-auto"
        >
          {t.ctaButton}
          <span className="sr-only"> {t.newTab}</span>
        </a>
      </div>
    </section>
  );
}
