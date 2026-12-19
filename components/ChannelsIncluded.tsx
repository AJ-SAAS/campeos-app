// "All 8 channels included" for the in-app plan screens (/start paywall and
// /billing). Same message as the sales page's pricing cards
// (components/landing/PlanChannels.jsx), styled for the app. The channels
// are the ones Campeos writes for (lib/onboarding/answers.ts PLATFORMS).
/* eslint-disable @next/next/no-img-element */

const EMAIL = (
  <svg width={32} height={32} viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="8" fill="#4F46E5" /><rect x="6" y="9" width="18" height="12.5" rx="2.6" fill="#FFFFFF" /><path d="M7 10.6l8 5.8 8-5.8" fill="none" stroke="#4F46E5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const SMS = (
  <svg width={32} height={32} viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="8" fill="#16C33C" /><path d="M15 7.5c-5 0-9 3.2-9 7.1 0 2.2 1.3 4.2 3.3 5.5-.2 1.3-.9 2.5-1.8 3.3 1.9-.1 3.6-.8 4.9-1.8.8.2 1.7.3 2.6.3 5 0 9-3.2 9-7.2s-4-7.2-9-7.2z" fill="#FFFFFF" /></svg>
);

const CHANNELS: { label: string; svg?: React.ReactNode; img?: string }[] = [
  { label: "Email", svg: EMAIL },
  { label: "SMS", svg: SMS },
  { label: "Facebook", img: "/brand/facebook.png" },
  { label: "Instagram", img: "/brand/instagram.png" },
  { label: "TikTok", img: "/brand/tiktok.png" },
  { label: "LinkedIn", img: "/brand/linkedin.png" },
  { label: "Threads", img: "/brand/threads.png" },
  { label: "YouTube", img: "/brand/youtube.png" },
];

export function ChannelsIncluded({ className = "" }: { className?: string }) {
  return (
    <div className={className} style={{ padding: 16, borderRadius: 16, background: "#F8F6FB", border: "1px solid #EEEAF4" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: "#17131F" }}>All 8 channels included</span>
        <span style={{ padding: "3px 10px", borderRadius: 999, background: "#E7F8EF", color: "#166534", fontSize: 12, fontWeight: 600 }}>$0 per extra channel</span>
      </div>
      <ul aria-label="Channels Campeos writes for" style={{ listStyle: "none", margin: "14px 0 0", padding: 0, display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "10px 6px" }}>
        {CHANNELS.map((c) => (
          <li key={c.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, minWidth: 0 }}>
            <span style={{ width: 36, height: 36, borderRadius: 10, background: "#FFFFFF", border: "1px solid #ECE8F2", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              {c.svg ?? <img src={c.img} alt="" width={22} height={22} style={{ width: 22, height: 22, objectFit: "contain" }} />}
            </span>
            <span style={{ fontSize: 11.5, color: "#6B6577", whiteSpace: "nowrap" }}>{c.label}</span>
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 10, fontSize: 12.5, color: "#8A8494" }}>Plus ads for Facebook and Instagram. Same on every plan.</div>
    </div>
  );
}
