import { ArrowRight, CalendarCheck2, CheckCircle2, Code2, Palette, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import ApiCodeExample from './api-code-example';
import Demo from './demo';
import InstallCommand from './install-command';

const sellingPoints = [
  'Single, range & multi modes',
  'WAI-ARIA grid',
  'Locales & RTL',
];

export default function HomePage() {
  return (
    <div className="w-full flex-1">
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-fd-border/70 bg-white dark:bg-[#131316]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-orb-1 absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#c5a059]/15 blur-3xl" />
          <div className="bg-orb-2 absolute -bottom-28 right-8 h-96 w-96 rounded-full bg-[#c5a059]/10 blur-3xl" />
          <div className="bg-orb-3 absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-7">
            <h1 id="hero-heading" className="max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-fd-foreground sm:text-5xl lg:text-[3.25rem]">
              Modular, Lightweight &amp; Type-Safe{' '}
              <span className="text-[#9a752f] dark:text-[#dfb760]">Datepicker</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-fd-muted-foreground">
              Build date range pickers, single or multiple selection calendars,
              or headless custom layouts tailored to any React design system.
            </p>

            <ul className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-fd-muted-foreground">
              {sellingPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-[#9a752f] dark:text-[#dfb760]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 max-w-xl rounded-2xl border border-fd-border bg-fd-card p-4 shadow-sm">
              <InstallCommand />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/docs/"
                className="inline-flex items-center gap-2 rounded-lg bg-[#c5a059] px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-[#d2ad68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#131316]"
              >
                Get Started <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/docs/recipes/basic"
                className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-semibold text-fd-foreground transition-colors hover:bg-fd-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#131316]"
              >
                <Code2 aria-hidden="true" className="h-4 w-4 text-[#9a752f] dark:text-[#dfb760]" />
                Explore Demos and API
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Demo />
          </div>
        </div>
      </section>

      <section aria-labelledby="features-heading" className="bg-fd-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 id="features-heading" className="max-w-xl text-balance text-3xl font-semibold leading-tight tracking-tight text-fd-foreground sm:text-4xl">
              <span className="text-[#9a752f] dark:text-[#dfb760]">Ready</span> out of the box, fully{' '}
              <span className="text-[#9a752f] dark:text-[#dfb760]">customizable</span> inside.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-fd-muted-foreground">
              Drop in <code>Calendar</code> for a ready-to-use UI, or compose
              your own markup with the headless <code>useDates</code> hook.
            </p>

            <div className="mt-6">
              <ApiCodeExample />
            </div>
          </div>

          <ul className="flex flex-col gap-4 lg:col-span-5">
            <li className="rounded-xl border border-fd-border bg-fd-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c5a059]/10 text-[#8a682b] dark:text-[#dfb760]">
                  <CalendarCheck2 aria-hidden="true" className="h-4 w-4" />
                </span>
                <h3 className="font-semibold text-fd-foreground">Form-Ready, Controlled or Uncontrolled</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-fd-muted-foreground">
                Drive selection with <code>selected</code> + <code>onChange</code>,
                or drop it in uncontrolled with <code>defaultSelected</code> — and
                control the visible month via <code>offset</code> when you need to.
              </p>
            </li>

            <li className="rounded-xl border border-fd-border bg-fd-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c5a059]/10 text-[#8a682b] dark:text-[#dfb760]">
                  <Palette aria-hidden="true" className="h-4 w-4" />
                </span>
                <h3 className="font-semibold text-fd-foreground">
                  Predictable <code>rmd-*</code> Styling
                </h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-fd-muted-foreground">
                Target semantic states like <code>.rmd-day-selected</code> and{' '}
                <code>.rmd-day-range-between</code>, or override the CSS variables.
              </p>
            </li>

            <li className="rounded-xl border border-fd-border bg-fd-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c5a059]/10 text-[#8a682b] dark:text-[#dfb760]">
                  <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
                </span>
                <h3 className="font-semibold text-fd-foreground">Flexible Constraints &amp; Views</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-fd-muted-foreground">
                Enforce <code>minDate</code>, <code>maxDate</code>, and{' '}
                <code>disabledDates</code>, add custom <code>modifiers</code>, or
                render multi-month and yearly layouts.
              </p>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
