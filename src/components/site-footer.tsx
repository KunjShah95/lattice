import Link from "next/link";
import { Logo } from "./logo";
import { ProductHuntBadge } from "./product-hunt-badge";
import { categories, stackLayers, toolCount } from "@/lib/data";
import { glossary } from "@/lib/glossary";
import { site } from "@/lib/site";

/**
 * Site-wide navigation.
 *
 * Every top-level page is listed here. The footer is the only place a reader
 * can reach everything without using the header, so a route that exists but is
 * not linked from here is effectively invisible to anyone not already on it:
 * which is how the glossary ended up reachable only by typing the URL.
 *
 * Columns are grouped by what a reader is looking for, not by internal type:
 *   - Layers: the 9 numbered stack layers, in stack order
 *   - Sections: off-stack material, which has no layer number
 *   - Index: cross-cutting pages that cut across the stack
 */
export function SiteFooter() {
  const layers = stackLayers;
  const offStack = categories.filter((c) => c.layer === null);

  return (
    <footer className="mt-24 border-t border-border pb-[env(safe-area-inset-bottom)]">
      <div className="page-shell py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 max-w-[30ch] text-pretty text-[14.5px] leading-relaxed text-fg-muted">
              {site.tagline}
            </p>
            <p className="mt-4 font-mono text-[13px] tabular-nums text-fg-subtle">
              {toolCount} tools · {layers.length} layers · {glossary.length} terms
            </p>
            <ProductHuntBadge className="mt-4" />
            {/* UsefulShelf listing badge. Rendered unconditionally — no cookie,
                region or A/B gate — so UsefulShelfBot's daily crawl finds it in
                the server-sent HTML on the submitted page and the listing stays
                public. One badge only: the earlier `lattice` listing was
                superseded by `lattice-9fc3de` when the domain moved to
                lattice.kunjshah.in, so keeping both would have been duplicate
                credit for the same product. */}
            <a
              href="https://usefulshelf.co/apps/lattice-9fc3de?utm_source=lattice.kunjshah.in&utm_medium=referral&utm_campaign=badge&utm_content=lime"
              target="_blank"
              rel="nofollow noopener"
              className="mt-4 inline-block"
            >
              <img
                src="https://usefulshelf.co/badge/lattice-9fc3de.svg?theme=lime"
                alt="Featured on UsefulShelf"
                width={248}
                height={66}
              />
            </a>
            {/* Smol Rank listing badge. */}
            <a
              href="https://smolrank.com/projects/lattice?utm_source=badge"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block"
            >
              <img
                src="https://smolrank.com/smolrank/images/badges/featured-on-light.svg"
                alt="Featured on Smol Rank"
                height={44}
                style={{ height: 44, width: "auto" }}
              />
            </a>
            {/* Peerlist Launchpad badge. */}
            <a
              href="https://peerlist.io/kunjshah/project/lattice"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Launched on Peerlist"
              className="mt-4 inline-block"
            >
              <img
                src="https://dqy38fnwh4fqs.cloudfront.net/website/project-spotlight/launched-on-new-light.webp"
                alt="Launched on Launchpad by Peerlist"
                height={44}
                className="block dark:hidden"
                style={{ height: 44, width: "auto" }}
              />
              <img
                src="https://dqy38fnwh4fqs.cloudfront.net/website/project-spotlight/launched-on-new-dark.webp"
                alt="Launched on Launchpad by Peerlist"
                height={44}
                className="hidden dark:block"
                aria-hidden="true"
                style={{ height: 44, width: "auto" }}
              />
            </a>
          </div>

          <FooterColumn title="Layers">
            {layers.map((c) => (
              <FooterLink key={c.slug} href={`/${c.slug}`}>
                <span className="font-mono text-[13px] tabular-nums text-fg-subtle">
                  {c.index}
                </span>
                <span className="truncate">{c.short}</span>
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Sections">
            {offStack.map((c) => (
              <FooterLink key={c.slug} href={`/${c.slug}`}>
                {c.title}
              </FooterLink>
            ))}
            <FooterLink href="/glossary">Glossary</FooterLink>
          </FooterColumn>

          <FooterColumn title="Index">
            <FooterLink href="/">Home</FooterLink>
            <FooterLink href="/fix">Fix a symptom</FooterLink>
            <FooterLink href="/all">All tools</FooterLink>
            <FooterLink href="/compare">Comparisons</FooterLink>
            {/* The other half of the comparison decision: the reader who has
                already decided to leave a tool rather than choose between two. */}
            <FooterLink href="/alternatives">Alternatives</FooterLink>
            <FooterLink href="/blog">Essays</FooterLink>
            <FooterLink href="/roles">By role</FooterLink>
            <FooterLink href="/bands">By band</FooterLink>
            <FooterLink href="/review">Stack review</FooterLink>
            <FooterLink href="/methodology">Methodology</FooterLink>
            {/* Next to methodology rather than under "Submit", because it is the
                evidence for the claim methodology makes rather than a way to
                challenge it. */}
            <FooterLink href="/corrections">Corrections</FooterLink>
            {/* Beside corrections, which is the history; this is the guard that
                the history sits behind. */}
            <FooterLink href="/verification">Freshness ledger</FooterLink>
            {/* Beside methodology rather than under "Corrections" because it is
                how you challenge a selection, not how you report a broken
                link, and methodology is what defines the bar it is judged
                against. */}
            <FooterLink href="/submit">Submit a tool</FooterLink>
            <FooterLink href="https://github.com/KunjShah95/awesome-ai-infrastructure">The list on GitHub</FooterLink>
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          {/* A wrapping flex row: JSX drops the whitespace between these
              links, so as plain inline text the line had no break points and
              ran 28px off a 320px phone. */}
          <p className="flex flex-wrap items-center gap-y-1 font-mono text-[13px] text-fg-subtle">
            © {site.copyrightYear}{" "}{site.author?.url ? (<a href={site.author.url} className="transition-colors hover:text-fg-muted">{site.copyrightHolder}</a>) : (site.copyrightHolder)}
            <span className="px-2" aria-hidden="true">·</span>
            <Link href="/contact" className="transition-colors hover:text-fg-muted">
              Contact
            </Link>
            <span className="px-2" aria-hidden="true">·</span>
            <Link href="/about" className="transition-colors hover:text-fg-muted">
              About
            </Link>
            <span className="px-2" aria-hidden="true">·</span>
            <Link href="/privacy" className="transition-colors hover:text-fg-muted">
              Privacy
            </Link>
            <span className="px-2" aria-hidden="true">·</span>
            <Link href="/returns" className="transition-colors hover:text-fg-muted">
              Returns
            </Link>
          </p>
          <p className="font-mono text-[13px] text-fg-subtle">
            <a
              href={site.contact.href}
              className="transition-colors hover:text-fg-muted"
            >
              {site.contact.label}
            </a>
            <span className="px-2" aria-hidden="true">
              ·
            </span>
            <a
              href="https://www.producthunt.com/products/lattice-12"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-fg-muted"
            >
              Product Hunt
            </a>
            {site.contact.x ? (
              <>
            <span className="px-2" aria-hidden="true">
              ·
            </span>
            <a
              href={site.contact.x}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-fg-muted"
            >
              X / Twitter
            </a>
              </>
            ) : null}
          </p>
        </div>
        <p className="mt-3 font-mono text-[13px] text-fg-subtle">
          A curated index. All tools belong to their respective authors.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <nav aria-label={title}>
      <h2 className="t-label">
        {title}
      </h2>
      <ul className="mt-3 space-y-2">{children}</ul>
    </nav>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="group flex min-h-9 items-baseline gap-2 text-[14.5px] text-fg-muted transition-colors hover:text-fg"
      >
        {/* A short lead rule draws in ahead of the label on hover, so the
            link being pointed at is marked without a colour shift alone. */}
        <span
          aria-hidden="true"
          className="h-px w-0 shrink-0 self-center bg-accent transition-[width] duration-300 ease-[var(--ease-out)] group-hover:w-2.5"
        />
        {children}
      </Link>
    </li>
  );
}
