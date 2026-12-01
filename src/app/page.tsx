import Link from "next/link";
import { CategorySection } from "@/components/category-section";
import { AskAi } from "@/components/ask-ai";
import { QuickAnswers, RulesOfThumb } from "@/components/page-guidance";
import { PAGE_GUIDANCE } from "@/lib/guidance";
import { ProductHuntBadge } from "@/components/product-hunt-badge";
import { StackDiagram } from "@/components/stack-diagram";
import { HeroBuilder, HeroPicker } from "@/components/hero-builder";
import { HERO_VOLUME_LABEL, heroStacks } from "@/lib/hero-stacks";
import { StartHere } from "@/components/start-here";
import { allTools, categories, stackLayers, toolCount } from "@/lib/data";
import { toJsonLd } from "@/lib/jsonld";
import { faqPageJsonLd, graph, siteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { bandColor } from "@/lib/layer";
import { resolvedSymptoms } from "@/lib/symptoms";

const HEADLINE = ["The", "infrastructure", "behind", "working", "AI", "systems."];

/** Names for the marquee: a spread across the whole index, not the first 30. */
const MARQUEE = allTools
  .filter((_, i) => i % 3 === 0)
  .slice(0, 36)
  .map((t) => t.name);

const STATS = [
  { value: String(toolCount), label: "tools indexed" },
  { value: String(stackLayers.length), label: "stack layers" },
  { value: "2", label: "sentences per entry: use it, skip it" },
  { value: "6mo", label: "max age of any licence or cost fact" },
] as const;

function Arrow() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="nudge shrink-0"
    >
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="page-shell">
      {/* Site-level identity. Every other page references these nodes by @id
          rather than restating them. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(graph(siteJsonLd(), faqPageJsonLd(PAGE_GUIDANCE.home.answers, site.url))) }}
      />

      {/* Hero. One idea, one action, one picture, and the picture answers.
          The reader says what they are building and the diagram fills in with
          the stack for it (`hero-builder.tsx`); the one button then opens the
          full builder on that stack. */}
      <section className="relative pb-16 pt-14 sm:pb-20 sm:pt-20">
        <span aria-hidden="true" className="spot-beam" />
        <HeroBuilder stacks={heroStacks}>
          <div className="relative grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
            <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
              <p className="hero-pill border-beam t-label !text-fg-muted">
                <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 rounded-full bg-band-state" />
                {toolCount} tools · nine layers · checked this quarter
              </p>

              <h1 className="t-display mt-6">
                {HEADLINE.map((word, i) => (
                  <span key={word}>
                    <span className="mask-line">
                      <span
                        style={{ "--i": i } as React.CSSProperties}
                        className={word === "working" ? "serif-accent text-glow pr-[0.08em]" : undefined}
                      >
                        {word}
                      </span>
                    </span>
                    {i < HEADLINE.length - 1 ? " " : null}
                  </span>
                ))}
              </h1>

              <p className="t-lead measure mt-6">
                Every entry carries two sentences: when to use it, and when to
                skip it. Most directories publish the first. This one publishes
                the second, because that is the sentence that tells you whether
                anything here is worth your time.
              </p>

              <HeroPicker
                volume={HERO_VOLUME_LABEL}
                browse={
                  <Link
                    href="/all"
                    className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-fg-muted transition-colors hover:text-fg"
                  >
                    or browse all {toolCount}
                    <span aria-hidden="true" className="nudge">
                      →
                    </span>
                  </Link>
                }
              />

              <p className="mt-6 max-w-[46ch] text-[14.5px] leading-relaxed text-fg-muted">
                Licence and cost facts are dated, and the build fails if any
                entry is more than six months old. A stale entry cannot reach
                production.
                <Link
                  href="/methodology"
                  className="ml-1 text-fg underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
                >
                  Read the method
                </Link>
                .
              </p>
            </div>

            <div className="glass-frame">
              <StackDiagram />
            </div>
          </div>
        </HeroBuilder>
      </section>

      {/* Names, drifting. Proof of breadth before any claim about it. */}
      <div aria-hidden="true" className="marquee border-y border-border py-4 [--marquee-gap:2.75rem] [--marquee-duration:80s]">
        {[0, 1].map((n) => (
          <div key={n} className="marquee-track font-mono text-[13px] text-fg-subtle">
            {MARQUEE.map((name) => (
              <span key={name} className="whitespace-nowrap">
                {name}
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Four numbers, set large. */}
      <section aria-label="The index in numbers" className="py-14 sm:py-16">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {STATS.map((x) => (
            <div key={x.label}>
              <dd className="t-display !text-[clamp(2.5rem,5vw,3.75rem)] text-glow w-fit">{x.value}</dd>
              <dt className="mt-2 max-w-[22ch] text-[14px] leading-snug text-fg-muted">{x.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Symptom entry. Most readers arrive with a problem, not a category —
          and no other index in the category routes by symptom. */}
      <section aria-labelledby="fix-heading" className="section">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="t-label">Start from the symptom</p>
            <h2 id="fix-heading" className="t-h2 mt-3">
              Something is wrong. <span className="serif-accent text-glow pr-[0.06em]">Where?</span>
            </h2>
          </div>
          <Link
            href="/fix"
            className="group inline-flex min-h-10 items-center gap-1.5 text-[14.5px] font-medium text-fg-muted transition-colors hover:text-fg"
          >
            All symptoms
            <span aria-hidden="true" className="nudge">→</span>
          </Link>
        </div>

        <ul className="bento mt-10">
          {resolvedSymptoms.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`/fix/${s.slug}`}
                data-spot=""
                style={{ "--spot": bandColor(s.band) } as React.CSSProperties}
                className="crop group relative flex h-full min-h-[10.5rem] flex-col justify-between gap-8 overflow-hidden rounded-[var(--r-sheet)] border border-border bg-bg-elevated p-6 shadow-ink transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-lift"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-fg-muted">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-125"
                      style={{ backgroundColor: bandColor(s.band) }}
                    />
                    {s.label}
                  </span>
                  <span aria-hidden="true" className="font-mono text-[12px] text-fg-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="flex items-end justify-between gap-3">
                  <span className="text-pretty text-[20px] font-medium leading-snug tracking-[-0.02em] transition-colors group-hover:text-accent">
                    {s.title}
                  </span>
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/compare"
              className="crop group relative flex h-full min-h-[10.5rem] flex-col justify-between gap-8 overflow-hidden rounded-[var(--r-sheet)] border border-border-strong bg-bg-sunken p-6 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-fg-muted">
                Choosing, not fixing
              </span>
              <span className="flex items-end justify-between gap-3">
                <span className="text-pretty text-[20px] font-medium leading-snug tracking-[-0.02em] transition-colors group-hover:text-accent">
                  Compare tools, including across layers
                </span>
                <Arrow />
              </span>
            </Link>
          </li>
        </ul>
      </section>

      {/* Decision path — the index answers "what exists", this answers
          "given what I am building, which parts matter". */}
      <section id="start-here" className="section scroll-mt-20">
        <StartHere />
      </section>

      {/* The index — the legend for the diagram above. */}
      <div id="all" className="scroll-mt-20">
        <div className="pt-4">
          <p className="t-label">The index</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="t-h2">Nine layers, <span className="serif-accent text-glow pr-[0.06em]">substrate</span> first.</h2>
            <span className="font-mono text-[13px] tabular-nums text-fg-subtle">
              {categories.length} sections · {toolCount} tools
            </span>
          </div>
          <p className="measure mt-3 text-[15.5px] leading-relaxed text-fg-muted">
            Ordered by where a request passes through, not by popularity. Open a
            section to see every entry in it.
          </p>
        </div>

        <div className="mt-10">
          {categories.map((category) => (
            <CategorySection key={category.slug} category={category} collapsible />
          ))}
        </div>
      </div>

      {/* Colophon.

          Opens with the definition this homepage exists to rank for. "AI
          infrastructure" is the head term; the two sentences that follow are
          written to stand alone as a quoted answer, naming each layer so an
          answer engine can lift the passage whole. Counts come from the
          dataset, not prose, so they cannot drift.
      */}
      <section className="section">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="panel p-7">
            <h2 className="t-h3">What is AI infrastructure?</h2>
            <p className="measure mt-3 text-[15.5px] leading-relaxed text-fg-muted">
              AI infrastructure is everything between your product and the model:
              runtimes that serve weights, gateways that route requests, stores
              that hold embeddings, frameworks that run agents, and evals that
              say whether any of it works. Lattice indexes {toolCount} such tools
              as one stack, ordered by depth —{" "}
              <Link
                href="/all"
                className="text-fg underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
              >
                browse every tool
              </Link>
              , or{" "}
              <Link
                href="/stack-builder"
                className="text-fg underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
              >
                build your stack
              </Link>
              .
            </p>
          </div>

          <div className="panel p-7">
            <h2 className="t-h3">How this list is kept</h2>
            <p className="measure mt-3 text-[15.5px] leading-relaxed text-fg-muted">
              Entries are hand-picked rather than submitted, and ordered by where
              they sit in a real system rather than by how popular they are. Any
              licence or cost figure older than six months fails the build. When
              something changes, it is listed on{" "}
              <Link
                href="/corrections"
                className="text-fg underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
              >
                Corrections
              </Link>
              .
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={site.contact.href}
                className="text-[14.5px] font-medium text-fg-muted underline decoration-border-strong underline-offset-4 transition-colors hover:text-fg"
              >
                Suggest a tool
              </a>
              <ProductHuntBadge />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-fg-subtle">
          <Link href="/all" className="transition-colors hover:text-fg">
            All {toolCount} tools, filterable →
          </Link>
          <Link href="/start" className="transition-colors hover:text-fg">
            Learn the nine layers from zero →
          </Link>
        </div>
      </section>

      {/* Rules of thumb and quick answers: the house voice, stated once on
          the front page and repeated in context on every page below it. */}
      <section className="section">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
          <RulesOfThumb rules={PAGE_GUIDANCE.home.rules} className="" />
          <QuickAnswers answers={PAGE_GUIDANCE.home.answers} className="" />
        </div>
      </section>

      <AskAi url={site.url} className="section" />

      {/* Closing call: the one place the page asks for something. */}
      <section className="pb-8 sm:pb-12">
        <div className="cta-sheet relative overflow-hidden rounded-[var(--r-sheet)] border border-border-strong px-6 py-14 text-center sm:px-12 sm:py-20">
          <h2 className="t-h1 mx-auto max-w-[18ch]">
            Pick the parts. <span className="serif-accent text-glow pr-[0.06em]">Skip</span> the guesswork.
          </h2>
          <p className="t-lead mx-auto mt-5 max-w-[48ch]">
            Tell the builder what you are shipping and get a stack, a cost
            heuristic and the reasons each tool made the cut.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/stack-builder" className="btn-glow group inline-flex h-12 items-center gap-2 px-6 text-[16px] font-medium">
              Build my stack
              <Arrow />
            </Link>
            <Link href="/all" className="btn-paper inline-flex h-12 items-center px-6 text-[16px] font-medium">
              Browse all {toolCount}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
