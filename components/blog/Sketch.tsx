import localFont from "next/font/local";

// Hand-drawn "whiteboard" sketches used inside blog posts
// (components/blog/sketches/*). Each sketch is plain inline SVG so it
// stays crisp at any size, loads with the page, and its words are real
// text that search engines can read. Patrick Hand gives every sketch the
// same marker-pen lettering on every device. The font file is
// self-hosted (SIL Open Font License) so builds never depend on Google Fonts.
const hand = localFont({ src: "./fonts/PatrickHand-Regular.woff2", variable: "--font-sketch", display: "swap" });

export const HAND_FONT = "var(--font-sketch), 'Marker Felt', 'Comic Sans MS', cursive";

export function Sketch({ children }: { children: React.ReactNode }) {
  return <figure className={`${hand.variable} my-10`}>{children}</figure>;
}
