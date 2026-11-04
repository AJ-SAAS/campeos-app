// The named moves a single line of copy can make, for "why this line
// works" in the post editor. A fixed list on purpose: the writer has to
// pick one of these, so it can never invent a framework, a study or a
// source to explain itself.

export const LINE_MOVES: Record<string, string> = {
  "Pain in their words": "names what hurts the way the buyer would say it",
  "Lived-in moment": "a small, real moment the reader knows by heart",
  "Not your fault": "takes the blame off the reader so they keep reading",
  "Cost of waiting": "shows what staying stuck costs them",
  "Open loop": "starts a thought and saves the answer for later",
  "Curiosity subject": "a subject line they have to open to finish",
  "Specific detail": "a concrete detail only this offer has",
  "Before and after": "where they are now next to where they could be",
  "Future pacing": "lets them picture life after they buy",
  "Objection handled": "answers the doubt before they raise it",
  "Social proof": "real proof from real customers",
  "Bonus stack": "adds to what they get so the price feels small",
  Guarantee: "takes the risk off the buyer",
  Deadline: "a real end date that makes now the time",
  Scarcity: "a real limit on how many",
  "Pattern break": "says something they don't expect, so they stop",
  Takeaway: "tells some readers this isn't for them",
  "Clear next step": "one simple thing to do next",
};

export interface LineWhy {
  /** The exact words from the post this is about. */
  line: string;
  /** One of LINE_MOVES. */
  move: string;
  /** One short, plain sentence on why it's there. */
  why: string;
}

/** Keeps only notes that quote the post exactly and use a known move. */
export function cleanLineWhys(raw: unknown, copy: Record<string, string>): LineWhy[] {
  if (!Array.isArray(raw)) return [];
  const text = Object.entries(copy)
    .filter(([k]) => k !== "source")
    .map(([, v]) => v.toLowerCase())
    .join("\n");
  const out: LineWhy[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const r = item as Record<string, unknown>;
    const line = typeof r.line === "string" ? r.line.trim().replace(/^["'“]+|["'”]+$/g, "").replace(/\.{3}$|…$/, "").trim() : "";
    const move = typeof r.move === "string" ? r.move.trim() : typeof r.play === "string" ? r.play.trim() : "";
    const why = typeof r.why === "string" ? r.why.trim().replace(/\s*—\s*/g, ", ") : "";
    if (line.length < 4 || !why) continue;
    if (!(move in LINE_MOVES)) continue;
    if (!text.includes(line.toLowerCase())) continue;
    if (out.some((o) => o.line === line)) continue;
    out.push({ line, move, why: why.length > 160 ? `${why.slice(0, 157)}...` : why });
    if (out.length === 3) break;
  }
  return out;
}

/** The list as the writer sees it in the prompt. */
export function lineMovesForPrompt(): string {
  return Object.entries(LINE_MOVES)
    .map(([name, what]) => `  "${name}": ${what}`)
    .join("\n");
}
