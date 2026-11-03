import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireVerifiedUser } from "@/lib/serverAuth";
import { isAdminUid, claimDaily, DAILY_LIMIT_MESSAGE } from "@/lib/access";
import { sharpenOffer } from "@/lib/ai/sharpenOffer";

// The Offer Sharpener's AI call (app/offers/sharpen/page.tsx). Grades the
// offer and writes the options for every lever in one request. Nothing is
// saved here: the page saves the user's picks onto the offer itself once
// they've confirmed each promise.

const requestSchema = z.object({
  offer: z.object({
    name: z.string().max(200),
    price: z.string().max(60),
    billing: z.string().max(20).optional(),
    audience: z.string().max(600),
    whatTheyGet: z.string().max(1200),
  }),
  salesPage: z.string().max(8000).optional(),
  proof: z.array(z.string().max(400)).max(20).optional(),
  answers: z
    .object({
      bestResult: z.string().max(600).optional(),
      different: z.string().max(600).optional(),
      objection: z.string().max(600).optional(),
    })
    .optional(),
});

export async function POST(req: NextRequest) {
  const gate = await requireVerifiedUser(req, isAdminUid);
  if (gate.error) return gate.error;
  const caller = gate.user;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Something in that request was missing." }, { status: 400 });
  }
  const { offer } = parsed.data;
  if (!offer.name.trim() && !offer.whatTheyGet.trim()) {
    return NextResponse.json({ ok: false, reason: "too_thin" });
  }

  if (!(await claimDaily(caller.uid, "sharpen", 20))) {
    return NextResponse.json({ error: DAILY_LIMIT_MESSAGE }, { status: 429 });
  }

  try {
    const plan = await sharpenOffer(parsed.data);
    return NextResponse.json({ ok: true, plan });
  } catch {
    return NextResponse.json({ ok: false, reason: "failed" });
  }
}
