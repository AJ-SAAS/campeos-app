import { Callout, Email, FAQItem, H2, KeepGoing, Lead, P, Table, TemplateCTA, UL } from "@/components/blog/Prose";

export default function LowTicketOfferEmailSequence() {
  return (
    <>
      <Lead>
        A low ticket offer email sequence sells a small product, often under $50, with a short run of emails. Send
        a freebie first, then pitch the paid offer in 3 to 4 emails over about a week: the pitch, a reminder with
        proof, and a last chance. After they buy, send a welcome email and one upsell. All six are written out
        below.
      </Lead>

      <H2>Meet the example</H2>
      <P>
        Nina sells Etsy shop tips. Her free gift is a checklist called <strong>5 Etsy Title Fixes</strong>. Her paid
        low ticket offer is the <strong>Etsy Listing Swipe File</strong>, an ebook for $27. Her bigger offer is a
        $197 course called <strong>Etsy Shop Sprint</strong>. Nina, the products and the links are made up. Swap in
        your own.
      </P>

      <H2>What counts as a low ticket offer</H2>
      <P>
        A low ticket offer is a small, easy yes. An ebook. A template pack. A checklist bundle. A short course. A
        workshop recording. The price is low so the risk feels low.
      </P>
      <P>It does two things. It earns a little money. And it turns a subscriber into a buyer. Buyers are much more likely to buy again.</P>

      <H2>The 6-email sequence</H2>
      <Table
        headers={["#", "When", "Email", "Job"]}
        rows={[
          [1, "Right after opt-in", "Deliver the freebie", "Give value fast"],
          [2, "Day 2", "The pitch", "Offer the paid next step"],
          [3, "Day 4", "Proof and reminder", "Show it works"],
          [4, "Day 6", "Last chance", "Close the offer"],
          [5, "After purchase", "Welcome", "Deliver and set up the next step"],
          [6, "Day 3 after purchase", "Upsell", "Offer the bigger thing"],
        ]}
      />

      <H2>Email 1: Deliver the freebie</H2>
      <Email subject="Your Etsy title checklist is here">
        {`Hi,

Here's your checklist: https://example.com/title-fixes

Start with fix number one. It takes about 10 minutes, and it's the one that moves the needle most.

Tomorrow I'll send a tip that goes with it.

Nina`}
      </Email>
      <P>Keep it clean. Do not pitch yet. The first email builds trust.</P>

      <H2>Email 2: The pitch</H2>
      <Email subject="The next step after the checklist">
        {`You've got the checklist. Nice.

If you want the full version, I made the Etsy Listing Swipe File.

It gives you:
- 50 listing titles you can adapt in minutes
- 20 product description templates
- A tag cheat sheet for 10 popular shop types

It's $27. You get it right away.

Get it here: https://example.com/swipe-file

Nina`}
      </Email>

      <H2>Email 3: Proof and reminder</H2>
      <Email subject="What Tara did with it">
        {`Tara sells printable planners. She told me she rewrote her top five listings using the swipe file in one evening.

"I stopped staring at a blank box," she said. "I just filled in the pattern."

The Etsy Listing Swipe File is $27 until Friday. After that it goes up to $37.

https://example.com/swipe-file

Nina`}
      </Email>
      <P>Tara is made up for the example. Use a real buyer in yours.</P>

      <H2>Email 4: Last chance</H2>
      <Email subject="Price goes up tonight">
        {`The launch price for the Etsy Listing Swipe File ends tonight at 11:59pm ET.

After that, it's $37.

https://example.com/swipe-file

That's the last email about it.

Nina`}
      </Email>
      <P>Only say &quot;price goes up&quot; if it really does.</P>

      <H2>Email 5: Welcome (after purchase)</H2>
      <Email subject="You're in. Start here">
        {`Thanks for getting the Etsy Listing Swipe File.

Here's your download: https://example.com/swipe-file/download

Do this first: open the title section and rewrite your best-selling listing. Just one.

Stuck? Reply to this email. I read them.

Nina`}
      </Email>
      <P>
        A buyer email is a selling email too. When people start using what they bought, they stay happy and ask
        for refunds less often.
      </P>

      <H2>Email 6: The upsell</H2>
      <Email subject="Ready for the next step?">
        {`You've had the swipe file for a few days.

If you want to go from better listings to a shop that sells every week, here's what I'd do next: Etsy Shop Sprint.

It's a 4-week course for sellers who already have listings and want more sales. $197. Buyers of the swipe file get $20 off.

https://example.com/shop-sprint

No worries if not yet.

Nina`}
      </Email>
      <P>Send this only to buyers. Wait until they have had time to use the first product.</P>

      <H2>Where the free preview fits</H2>
      <P>
        Many sellers give a taste of the product before the pitch: a chapter, a sample template, a short video.
        People see what they get. The pitch becomes easy. Campeos works the same way: you see a free preview before
        you pay.
      </P>

      <H2>Mistakes to skip</H2>
      <UL>
        <li>
          <strong>Pitching in the first email.</strong> Deliver first.
        </li>
        <li>
          <strong>Too many offers.</strong> Pick one paid offer.
        </li>
        <li>
          <strong>No deadline.</strong> A small offer still needs a reason to act today.
        </li>
        <li>
          <strong>Forgetting the buyers.</strong> The welcome and upsell emails are where the next sale lives.
        </li>
        <li>
          <strong>Hiding the price.</strong> Say it early.
        </li>
      </UL>

      <H2>Frequently asked questions</H2>
      <FAQItem q="What price counts as low ticket?">
        It is not a fixed rule. Many sellers use a range from a few dollars to under fifty. What matters is that it
        feels like an easy yes for your audience.
      </FAQItem>
      <FAQItem q="How many emails should I send?">
        Three or four to sell. Then one welcome and one upsell for buyers.
      </FAQItem>
      <FAQItem q="What if my list is cold?">
        Warm it first with value. Send two or three helpful emails before you pitch.
      </FAQItem>
      <FAQItem q="Do I need a landing page?">
        Yes. One simple page with the offer, the price, and the buy button.
      </FAQItem>
      <FAQItem q="What makes a good low ticket product?">
        It solves one small problem fast. It is easy to use. It leads naturally to your bigger offer.
      </FAQItem>

      <TemplateCTA href="/builder?template=ebook-low-ticket">
        Campeos has an Ebook Campaign for selling a low-ticket guide straight through, and a Lead Magnet Campaign
        for building the list first.
      </TemplateCTA>

      <KeepGoing
        links={[
          { href: "/blog/product-launch-email-sequence", label: "Product launch email sequence" },
          { href: "/blog/flash-sale-email-sequence", label: "Flash sale email sequence" },
          { href: "/blog/book-a-call-email-sequence", label: "Book a call email sequence" },
        ]}
      />

      <Callout>
        Example names, offers and links in this post (Nina, Tara, example.com) are made up to illustrate the
        structure. Swap in your own before you publish.
      </Callout>
    </>
  );
}
