// Shared typographic building blocks for blog post bodies (app/blog/content/*).
// No markdown pipeline in this app — posts are written as plain JSX using
// these components, so every post shares one consistent look without
// repeating Tailwind class strings in ten different files. Matches the
// app's existing serif-headline / DM Sans-body pairing (see
// tailwind.config.ts's fontFamily comment).

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-[24px] sm:text-[28px] leading-tight font-medium tracking-tight text-slate mt-12 mb-4">
      {children}
    </h2>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-[17px] sm:text-[18px] font-bold tracking-tight text-slate mt-8 mb-3">
      {children}
    </h3>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-[17px] leading-[1.7] text-slate/90 mb-5">{children}</p>;
}

export function Lead({ children }: { children: React.ReactNode }) {
  return <p className="text-[19px] sm:text-[21px] leading-[1.6] text-slate mb-8">{children}</p>;
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-5 space-y-2.5 text-[17px] leading-[1.7] text-slate/90 mb-5">{children}</ul>;
}

export function OL({ children }: { children: React.ReactNode }) {
  return <ol className="list-decimal pl-5 space-y-2.5 text-[17px] leading-[1.7] text-slate/90 mb-5">{children}</ol>;
}

// A single step/email in a sequence — the recurring shape across most of
// these posts (step N, a short label, then the detail).
export function Step({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 py-4 border-t border-line first:border-t-0 first:pt-0">
      <div className="shrink-0 w-8 h-8 rounded-full bg-agentWash text-clay font-mono text-sm font-bold flex items-center justify-center mt-0.5">
        {n}
      </div>
      <div className="min-w-0 flex-grow">
        <div className="font-display font-bold text-[15px] text-slate mb-1">{label}</div>
        <div className="text-[16px] leading-[1.65] text-slate/85">{children}</div>
      </div>
    </div>
  );
}

// A worked example — subject line, send time, etc. — set apart from the
// surrounding prose so it reads as "copy this" rather than more advice.
export function Example({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-xl border border-line bg-ivory px-5 py-4">
      {label && <div className="font-mono text-[11px] uppercase tracking-wider text-faint mb-2">{label}</div>}
      <div className="text-[16px] leading-[1.6] text-slate whitespace-pre-line">{children}</div>
    </div>
  );
}

export function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-xl border border-clay/20 bg-agentWash px-5 py-4 text-[16px] leading-[1.6] text-slate">
      {children}
    </div>
  );
}

// A send-schedule table ("# / Day / Email / Job") — the recurring
// at-a-glance overview near the top of most of these posts.
export function Table({ headers, rows }: { headers: string[]; rows: (string | number)[][] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-line">
      <table className="w-full text-[14px] sm:text-[15px] text-left border-collapse">
        <thead>
          <tr className="bg-ivory">
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-2.5 font-display font-bold text-slate border-b border-line">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-line last:border-b-0">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-2.5 text-slate/85 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// A single written-out email — subject line plus body — the core
// repeating unit of every sequence post. Reads as "copy this."
export function Email({
  subject,
  children,
}: {
  subject: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-6 rounded-xl border border-line bg-ivory overflow-hidden">
      <div className="px-5 py-3 border-b border-line bg-paper">
        <span className="font-mono text-[11px] uppercase tracking-wider text-faint mr-2">Subject</span>
        <span className="font-display font-bold text-[15px] text-slate">{subject}</span>
      </div>
      <div className="px-5 py-4 text-[16px] leading-[1.65] text-slate whitespace-pre-line">{children}</div>
    </div>
  );
}

// A question-and-answer pair for an FAQ section.
export function FAQItem({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <div className="py-3 border-t border-line first:border-t-0 first:pt-0">
      <div className="font-display font-bold text-[16px] text-slate mb-1.5">{q}</div>
      <div className="text-[16px] leading-[1.65] text-slate/85">{children}</div>
    </div>
  );
}

// A per-post "want this written for you?" box linking to the matching
// Campeos template — distinct from BlogPostLayout's generic bottom CTA,
// this one is specific to the post's own campaign.
export function TemplateCTA({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-8 rounded-xl border border-clay/20 bg-agentWash px-5 py-5">
      <div className="text-[16px] leading-[1.6] text-slate mb-3">{children}</div>
      <a
        href={href}
        className="inline-flex items-center justify-center h-10 px-4 rounded-[10px] bg-clay text-white text-[14px] font-bold"
      >
        Start a free preview
      </a>
    </div>
  );
}

// The "Keep going" list of links to other posts in the series.
export function KeepGoing({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="mt-10">
      <H2>Keep going</H2>
      <ul className="list-disc pl-5 space-y-2 text-[16px] text-clay font-bold">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
