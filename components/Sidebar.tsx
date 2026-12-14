"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/firebase/AuthProvider";
import { useSubscription } from "@/lib/firebase/useSubscription";
import type { Subscription } from "@/lib/firebase/subscription";
import { GetStartedWidget } from "@/components/GetStartedWidget";
import { getBusinessProfile, saveBusinessProfile } from "@/lib/firebase/businessProfile";
import { listOffers, Offer } from "@/lib/firebase/offers";
import { OFFER_CHANGED_EVENT } from "@/lib/currentOffer";

// The one sidebar for every signed-in page (approved "Campeos dashboard"
// design): logo, offer switcher, nav, and the person at the bottom, which
// opens Settings (billing and sign out live there now). One collapse
// toggle, one saved preference, the same icon-only rail everywhere it's
// used — the builder included.
//
// Below md it becomes a top bar plus a bottom tab bar. The builder uses
// it too, with `inBuilder`: hidden below lg, no mobile bars (the builder
// has its own mobile header) — otherwise identical, full width or
// collapsed exactly like the rest of the app.

type Active = "dashboard" | "daily" | "campaigns" | "offers" | "winning-copy" | "buyer-insights" | "settings" | null;

const COLLAPSE_KEY = "campeos.sidebarCollapsed";

export function Sidebar({
  active,
  inBuilder = false,
  currentOfferName,
  onPickOffer,
}: {
  active: Active;
  inBuilder?: boolean;
  /** Inside the builder: the open campaign's own offer name, shown (and
   * checked) in the switcher instead of the account's default offer. */
  currentOfferName?: string;
  /** Inside the builder: picking an offer here switches the OPEN
   * campaign's offer instead of the account-wide default. Without this,
   * the switcher still just sets "what I already know" for new
   * campaigns (its original job) — see OfferSwitcher's docblock. */
  onPickOffer?: (offer: Offer) => void;
}) {
  const { user, loading, signIn } = useAuth();
  const { sub, loading: subLoading, active: subActive } = useSubscription();

  // A single user-chosen collapse for the main sidebar, the same
  // preference and the same icon-only rail wherever it's shown — the
  // builder included. Starts expanded on every render, including the
  // server one, and only switches to a saved collapsed state once
  // mounted, so there's never a server/client markup mismatch — on a
  // machine that had it collapsed, that's one brief frame at full width
  // before it settles, a fair trade for not risking a hydration error.
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    try {
      if (localStorage.getItem(COLLAPSE_KEY) === "1") setCollapsed(true);
    } catch {
      // Private mode etc. Only a convenience.
    }
  }, []);

  function toggleCollapsed() {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");
      } catch {
        // Private mode etc. Only a convenience.
      }
      return next;
    });
  }

  const narrow = collapsed;

  return (
    <>
      {/* The collapse toggle lives on this wrapper, not inside <aside>.
          <aside> scrolls its own nav list (overflow-y-auto), and setting
          overflow on one axis makes a browser clip the other axis too —
          so a toggle button sitting half outside the aside's right edge,
          or a popover meant to float past the collapsed rail's edge, was
          getting the escaping half sliced clean off. This wrapper has no
          overflow rule of its own, so nothing anchored to it gets cut. */}
      <div
        className={`${inBuilder ? "hidden lg:flex" : "hidden md:flex"} ${
          narrow ? "w-[76px]" : "w-[248px]"
        } transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sticky top-0 h-screen relative shrink-0`}
      >
        <aside
          data-tour="side-nav"
          className="flex-1 min-w-0 bg-paper border-r border-[#F0F0F0] text-slate flex flex-col px-4 py-6 gap-5 overflow-y-auto"
        >
          <Link href="/dashboard" className={`px-1.5 ${narrow ? "flex justify-center" : ""}`} aria-label="Campeos home">
            {narrow ? (
              // eslint-disable-next-line @next/next/no-img-element -- local /public asset
              <img src="/logo-mark.png" alt="" className="w-8 h-8 object-contain" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- local /public asset
              <img src="/logo-lockup.png" alt="Campeos" className="h-[26px] w-auto object-contain" />
            )}
          </Link>

          {user && <OfferSwitcher uid={user.uid} collapsed={narrow} currentOverride={currentOfferName} onPick={onPickOffer} />}

          <nav aria-label="Main" className="flex flex-col gap-0.5">
            <NavItem href="/dashboard" label="Home" active={active === "dashboard"} collapsed={narrow}><GridIcon /></NavItem>
            <NavItem href="/campaigns" label="Campaigns" active={active === "campaigns"} collapsed={narrow}><CampaignsIcon /></NavItem>
            <NavItem href="/offers" label="Offers" active={active === "offers"} collapsed={narrow}><OffersIcon /></NavItem>
            <NavItem href="/winning-copy" label="Best performers" active={active === "winning-copy"} collapsed={narrow}><TrophyIcon /></NavItem>
            <NavItem href="/buyer-insights" label="Buyer insights" active={active === "buyer-insights"} collapsed={narrow}><BarsIcon /></NavItem>
            <NavItem href="/settings" label="Settings" active={active === "settings"} collapsed={narrow}><GearIcon /></NavItem>
          </nav>

          <div className="flex-grow" />

          {loading ? null : user ? (
            <Link
              href="/settings"
              title="Your account"
              className={`flex items-center gap-2.5 pt-3 px-1.5 border-t border-[#F0F0F0] rounded-none hover:opacity-80 ${
                narrow ? "justify-center px-0" : ""
              }`}
            >
              <Avatar photo={user.photoURL} name={user.displayName ?? user.email ?? ""} />
              <span className={`flex-grow min-w-0 ${narrow ? "hidden" : ""}`}>
                <span className="block text-sm font-semibold truncate">{user.displayName ?? user.email}</span>
                {!subLoading && (
                  <span
                    className={`flex items-center gap-1.5 text-[13px] ${
                      sub?.status === "past_due" ? "text-dangerFg font-semibold" : subActive ? "text-muted" : "text-clay font-semibold"
                    }`}
                  >
                    {subActive && sub?.status !== "past_due" && <span className="w-1.5 h-1.5 rounded-full bg-lime" />}
                    {planLabel(sub, subActive)}
                  </span>
                )}
              </span>
            </Link>
          ) : (
            <button
              onClick={() => signIn().catch(() => {})}
              className="w-full min-h-11 rounded-xl bg-slate text-white text-sm font-semibold"
            >
              {narrow ? "→" : "Sign in"}
            </button>
          )}
        </aside>

        {/* Collapse toggle — a small persistent affordance at the
            sidebar's edge (not hover-only: a first-time user has no way
            to discover a hover-only control). Chevron just flips
            direction rather than swapping icons, so the motion itself
            reads as "this edge moves." */}
        <button
          onClick={toggleCollapsed}
          aria-label={collapsed ? "Expand menu" : "Collapse menu"}
          title={collapsed ? "Expand menu" : "Collapse menu"}
          className="absolute -right-3 top-8 z-10 w-6 h-6 flex items-center justify-center rounded-full bg-white border border-[#E3E1E8] text-muted shadow-[0_4px_12px_-4px_rgba(23,19,31,.25)] transition-all duration-200 hover:text-slate hover:border-faint hover:scale-110 active:scale-95"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`}
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
      </div>

      {!inBuilder && (
        <>
          {user && <GetStartedWidget />}
          <header className="md:hidden flex items-center justify-between h-14 px-4 border-b border-[#F0F0F0] bg-paper">
            <Link href="/dashboard" aria-label="Campeos home">
              {/* eslint-disable-next-line @next/next/no-img-element -- local /public asset */}
              <img src="/logo-lockup.png" alt="Campeos" className="h-6 w-auto object-contain" />
            </Link>
            {user && (
              <Link href="/settings" aria-label="Settings" className="w-10 h-10 flex items-center justify-center text-muted">
                <Avatar photo={user.photoURL} name={user.displayName ?? user.email ?? ""} small />
              </Link>
            )}
          </header>
          <nav
            aria-label="Main"
            className="md:hidden fixed bottom-0 inset-x-0 z-30 flex items-stretch justify-around h-16 bg-paper border-t border-[#F0F0F0] pb-[env(safe-area-inset-bottom)]"
          >
            <MobileNavItem href="/dashboard" label="Home" active={active === "dashboard"}><GridIcon /></MobileNavItem>
            <MobileNavItem href="/campaigns" label="Campaigns" active={active === "campaigns"}><CampaignsIcon /></MobileNavItem>
            <MobileNavItem href="/offers" label="Offers" active={active === "offers"}><OffersIcon /></MobileNavItem>
            <MobileNavItem href="/winning-copy" label="Winners" active={active === "winning-copy"}><TrophyIcon /></MobileNavItem>
            <MobileNavItem href="/buyer-insights" label="Insights" active={active === "buyer-insights"}><BarsIcon /></MobileNavItem>
          </nav>
        </>
      )}
    </>
  );
}

/**
 * Shows the offer the agent works from (businessProfiles/{uid}) and lets
 * you switch to another saved offer. Switching updates the business
 * profile, which is what the agent reads as "what I already know" for
 * the NEXT campaign it writes.
 *
 * Inside the builder (`onPick` set), it instead switches the campaign
 * that's actually open, and `currentOverride` shows that campaign's own
 * offer name rather than the account-wide default. Without that split,
 * picking an offer here while a campaign is open looked like it worked
 * (the checkmark moved) but changed nothing in the campaign on screen.
 */
function OfferSwitcher({
  uid,
  collapsed = false,
  currentOverride,
  onPick,
}: {
  uid: string;
  collapsed?: boolean;
  currentOverride?: string;
  onPick?: (offer: Offer) => void;
}) {
  const [current, setCurrent] = useState<string | null>(null);
  // Distinct from current === null: that's also what a real offerless
  // account looks like, and without this the button says "Add your
  // offer" for a beat on every load, even for accounts that have one.
  const [loading, setLoading] = useState(true);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  // Collapsed mode's menu is wider than the icon-only rail it opens from,
  // so it has to float past the rail's edge — and the rail's own
  // overflow-y-auto (it scrolls the nav list) clips anything that tries
  // to escape it on either axis, not just the one that's set. Rendered
  // through a portal with its own fixed position, it isn't inside that
  // clipped box at all. Expanded mode doesn't need this: that menu stays
  // within the sidebar's own width, so it's left exactly as it was.
  const [menuPos, setMenuPos] = useState<{ top: number; left: number } | null>(null);

  useEffect(() => {
    getBusinessProfile(uid)
      .then((p) => setCurrent(p?.name || null))
      .catch(() => {})
      .finally(() => setLoading(false));
    listOffers(uid).then(setOffers).catch(() => {});
  }, [uid]);

  useEffect(() => {
    if (!open || !collapsed) {
      setMenuPos(null);
      return;
    }
    const update = () => {
      const r = btnRef.current?.getBoundingClientRect();
      if (r) setMenuPos({ top: r.top, left: r.right + 10 });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [open, collapsed]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (ref.current?.contains(target)) return;
      if (menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  async function pick(o: Offer) {
    setOpen(false);
    // Inside the builder, the builder also switches the open campaign.
    // Either way the picked offer becomes the account's current one, so
    // the Campaigns page and the builder always agree on which offer
    // you're working on.
    onPick?.(o);
    setCurrent(o.name);
    // Pages that scope themselves to the current offer (the Campaigns
    // gallery) listen for this, so they update without a reload.
    window.dispatchEvent(new CustomEvent<Offer>(OFFER_CHANGED_EVENT, { detail: o }));
    await saveBusinessProfile(uid, {
      name: o.name,
      price: o.price,
      audience: o.audience,
      whatTheyGet: o.whatTheyGet,
      tone: o.tone,
      readingLevel: o.readingLevel,
      fromName: o.fromName ?? "",
    }).catch(() => {});
  }

  const shown = currentOverride !== undefined ? currentOverride : current;
  const label = shown || "Add your offer";
  const initial = shown ? shown.trim().slice(0, 1).toUpperCase() : "+";

  if (loading) {
    return (
      <div
        aria-hidden="true"
        className={`w-full flex items-center gap-2.5 min-h-12 py-2 rounded-xl border border-[#ECEAF0] bg-paper animate-pulse ${
          collapsed ? "justify-center px-0" : "px-2.5"
        }`}
      >
        <span className="shrink-0 w-7 h-7 rounded-lg bg-[#F3EEFF]" />
        {!collapsed && <span className="flex-grow h-3.5 max-w-[120px] rounded-full bg-[#F0F0F0]" />}
      </div>
    );
  }

  const menuItems = (
    <>
      {offers.length > 0 && (
        <div className="px-2.5 pt-1.5 pb-1 font-mono text-[10px] uppercase tracking-wider text-faint">Your offers</div>
      )}
      {offers.map((o) => (
        <button
          key={o.id}
          role="menuitem"
          onClick={() => pick(o)}
          className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-sm hover:bg-[#F5F5F5]"
        >
          <span className="flex-grow truncate">{o.name}</span>
          {o.name === shown && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12l5 5 9-10" />
            </svg>
          )}
        </button>
      ))}
      <Link role="menuitem" href="/offers" className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-sm font-semibold text-clay hover:bg-[#F5F5F5]">
        + New offer
      </Link>
    </>
  );

  return (
    <div ref={ref} className="relative">
      <button
        ref={btnRef}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        title={collapsed ? label : undefined}
        className={`w-full flex items-center gap-2.5 min-h-12 py-2 rounded-xl border border-[#ECEAF0] bg-paper hover:bg-[#FAFAFA] ${
          collapsed ? "justify-center px-0" : "px-2.5 text-left"
        }`}
      >
        <span className="shrink-0 w-7 h-7 rounded-lg bg-[#F3EEFF] text-[#5B21B6] text-xs font-bold flex items-center justify-center">
          {initial}
        </span>
        {!collapsed && (
          <>
            <span className="flex-grow min-w-0 text-sm font-semibold truncate">{label}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B6577" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />
            </svg>
          </>
        )}
      </button>
      {open && !collapsed && (
        <div role="menu" className="absolute z-40 mt-1.5 left-0 right-0 p-1.5 rounded-xl border border-[#ECEAF0] bg-paper shadow-[0_20px_40px_-20px_rgba(23,19,31,.35)] animate-step-in">
          {menuItems}
        </div>
      )}
      {open && collapsed && menuPos &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{ top: menuPos.top, left: menuPos.left }}
            className="fixed z-40 w-64 p-1.5 rounded-xl border border-[#ECEAF0] bg-paper shadow-[0_20px_40px_-20px_rgba(23,19,31,.35)] animate-step-in"
          >
            {menuItems}
          </div>,
          document.body
        )}
    </div>
  );
}

function Avatar({ photo, name, small }: { photo: string | null; name: string; small?: boolean }) {
  const size = small ? "w-8 h-8 text-[11px]" : "w-9 h-9 text-[13px]";
  const initials = name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  if (photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={photo} alt="" className={`${size} shrink-0 rounded-full object-cover`} />;
  }
  return (
    <span
      className={`${size} shrink-0 rounded-full flex items-center justify-center text-white font-bold`}
      style={{ background: "linear-gradient(135deg,#3B1FD1,#9B1FD6 55%,#FF00B8)" }}
    >
      {initials || "?"}
    </span>
  );
}

function NavItem({
  href,
  label,
  active,
  collapsed = false,
  children,
}: {
  href: string;
  label: string;
  active?: boolean;
  /** The main sidebar's own user-toggled collapse. When true, the inline
   * label is swapped for a floating tooltip on hover/focus — the label
   * stays in the DOM either way (as a visually-hidden span when
   * collapsed), so the link's accessible name is never lost to a screen
   * reader just because the sidebar is narrow. The tooltip itself is
   * portaled to <body> with its own fixed position: it has to float past
   * the collapsed rail's right edge, and the rail's own overflow-y-auto
   * (for its scrolling nav list) would otherwise clip anything that
   * tries to escape it sideways. */
  collapsed?: boolean;
  children: React.ReactNode;
}) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [hover, setHover] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

  useEffect(() => {
    if (!collapsed || !hover) {
      setPos(null);
      return;
    }
    const r = linkRef.current?.getBoundingClientRect();
    if (r) setPos({ top: r.top + r.height / 2, left: r.right + 12 });
  }, [collapsed, hover]);

  return (
    <Link
      ref={linkRef}
      href={href}
      aria-current={active ? "page" : undefined}
      title={!collapsed ? label : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className={`relative flex items-center gap-3 min-h-11 px-3 rounded-[10px] text-[15px] transition-colors ${
        collapsed ? "justify-center px-0" : ""
      } ${active ? "bg-[#F5F5F5] text-slate font-semibold" : "text-[#5B5566] hover:bg-[#FAFAFA] hover:text-slate"}`}
    >
      <span className="shrink-0">{children}</span>
      {collapsed ? (
        <>
          <span className="sr-only">{label}</span>
          {hover &&
            pos &&
            createPortal(
              <span
                role="tooltip"
                style={{ top: pos.top, left: pos.left, transform: "translateY(-50%)" }}
                className="fixed z-20 pointer-events-none whitespace-nowrap rounded-lg bg-[#17131F] px-2.5 py-1.5 text-[13px] font-medium text-white shadow-[0_8px_20px_-6px_rgba(23,19,31,.5)] animate-step-in"
              >
                {label}
              </span>,
              document.body
            )}
        </>
      ) : (
        <span>{label}</span>
      )}
    </Link>
  );
}

function MobileNavItem({ href, label, active, children }: { href: string; label: string; active?: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex-1 flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${active ? "text-slate" : "text-faint"}`}
    >
      {children}
      {label}
    </Link>
  );
}

const ICON = { width: 19, height: 19, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function GridIcon() {
  return (
    <svg {...ICON} aria-hidden="true">
      <rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" />
      <rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" />
    </svg>
  );
}
function BoltIcon() {
  return (
    <svg {...ICON} aria-hidden="true">
      <path d="M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z" />
    </svg>
  );
}
function CampaignsIcon() {
  return (
    <svg {...ICON} aria-hidden="true">
      <circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="12" r="2.5" /><circle cx="6" cy="18" r="2.5" />
      <path d="M8.5 6H12a3 3 0 0 1 3 3v.5M8.5 18H12a3 3 0 0 0 3-3v-.5" />
    </svg>
  );
}
function OffersIcon() {
  return (
    <svg {...ICON} aria-hidden="true">
      <path d="M20 12l-8 8-8-8V4h8z" /><circle cx="8.5" cy="8.5" r="1.5" />
    </svg>
  );
}
function TrophyIcon() {
  return (
    <svg {...ICON} aria-hidden="true">
      <path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M12 13v4M8 20h8" />
    </svg>
  );
}
function BarsIcon() {
  return (
    <svg {...ICON} aria-hidden="true">
      <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />
    </svg>
  );
}
function GearIcon() {
  return (
    <svg {...ICON} aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
    </svg>
  );
}

/** Under the name in the sidebar: the plan, the trial end, or a failed payment. */
function planLabel(sub: Subscription | null, active: boolean): string {
  if (!sub || !active) return "No plan";
  if (sub.status === "past_due") return "Payment failed. Update your card";
  const name = sub.plan === "pro" ? "Pro" : "Starter";
  if (sub.status === "trialing" && sub.trialEnd) {
    const d = new Date(sub.trialEnd);
    if (!Number.isNaN(d.getTime())) return `${name} trial, ends ${d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;
  }
  if (sub.cancelAtPeriodEnd && sub.periodEnd) {
    const d = new Date(sub.periodEnd);
    if (!Number.isNaN(d.getTime())) return `${name} plan, ends ${d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;
  }
  return `${name} plan`;
}
