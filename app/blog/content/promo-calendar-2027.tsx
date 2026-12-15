import { Callout, H2, KeepGoing, Lead, P, Table, UL } from "@/components/blog/Prose";

// Every date below is checked against the 2027 calendar. "Start writing
// by" is always 3 weeks before the day. US-only holidays are marked.
export default function PromoCalendar2027() {
  return (
    <>
      <Lead>
        {
          "Every big sale date of 2027 in one place, with the day you should start writing for each one. Bookmark it, and you'll never notice a holiday two days too late again."
        }
      </Lead>
      <Callout>
        <strong>{"The short version:"}</strong>
        {
          " Start writing every holiday promo 3 weeks before the day. The biggest dates in 2027 are Valentine's Day (Sunday, February 14), Mother's Day in the US (Sunday, May 9), Black Friday (Friday, November 26) and Cyber Monday (Monday, November 29)."
        }
      </Callout>

      <H2>{"Why 3 weeks?"}</H2>
      <P>
        {
          "Most people start writing a holiday sale a few days before it. Then they rush, skip the warm-up emails and send one \"sale is on!\" email on the day. Three weeks gives you one week to plan, one week to write and check, and one week of warm-up messages before the sale opens."
        }
      </P>

      <H2>{"The 2027 promo calendar"}</H2>
      <Table
        headers={["Date", "Promo", "Start writing by", "Campaign to run"]}
        rows={[
          ["Sun, Feb 14", "Valentine's Day", "Jan 24", "Valentine's Day sale"],
          ["Mon, Feb 15", "Presidents' Day (US)", "Jan 25", "48-hour flash sale"],
          ["Mon, Mar 8", "International Women's Day", "Feb 15", "Flash sale or giveaway"],
          ["Wed, Mar 17", "St. Patrick's Day", "Feb 24", "48-hour flash sale"],
          ["Sun, Mar 28", "Easter", "Mar 7", "Holiday sale"],
          ["Sun, May 9", "Mother's Day (US)", "Apr 18", "Holiday sale with a gift option"],
          ["Mon, May 31", "Memorial Day (US)", "May 10", "48-hour flash sale"],
          ["Sun, Jun 20", "Father's Day (US)", "May 30", "Holiday sale with a gift option"],
          ["Sun, Jul 25", "Christmas in July", "Jul 4", "Flash sale or mini-launch"],
          ["Mon, Sep 6", "Labor Day (US)", "Aug 16", "48-hour flash sale"],
          ["Sun, Oct 31", "Halloween", "Oct 10", "Flash sale"],
          ["Thu, Nov 11", "Singles' Day", "Oct 21", "48-hour flash sale"],
          ["Fri, Nov 26", "Black Friday", "Nov 5", "Black Friday sale"],
          ["Sat, Nov 27", "Small Business Saturday", "Nov 6", "Daily deals"],
          ["Mon, Nov 29", "Cyber Monday", "Nov 8", "Cyber Monday sale"],
          ["Tue, Nov 30", "Giving Tuesday", "Nov 9", "Giveaway or social proof"],
          ["Mon, Dec 13", "Green Monday", "Nov 22", "Flash sale"],
          ["Sat, Dec 25", "Christmas", "Dec 4", "Holiday sale"],
          ["Sun, Dec 26", "Boxing Day (UK, Canada, Australia)", "Dec 5", "Flash sale"],
          ["Fri, Dec 31", "New Year's Eve", "Dec 10", "Cash injection or flash sale"],
        ]}
      />

      <H2>{"Use the quiet months for big launches"}</H2>
      <P>
        {
          "April and August have no big shopping holidays. That's good news: your buyers' inboxes are quieter, so a full product launch or webinar launch has less to compete with. Put your biggest launches there, and use the holidays for short, simple sales."
        }
      </P>

      <H2>{"A simple rhythm for the year"}</H2>
      <UL>
        <li>{"One big launch a quarter, in the quiet months."}</li>
        <li>{"One small promo a month, tied to a date from the table."}</li>
        <li>{"Black Friday and Cyber Monday as your biggest sale of the year."}</li>
        <li>{"No more than three or four discount sales a year, so your list doesn't learn to wait."}</li>
      </UL>

      <H2>{"How to use this calendar"}</H2>
      <P>
        {
          "Pick the 6 to 8 dates that fit your offer. Not every holiday fits every business, and that's fine. Put each \"start writing by\" date in your calendar today, with a reminder. When the reminder comes up, you write that promo. That one habit is the difference between a holiday you planned and a holiday you noticed too late."
        }
      </P>
      <P>
        {
          "If you use Campeos, pick the campaign type in the last column and it lays out every email, text, ad and post for you, day by day."
        }
      </P>

      <KeepGoing
        links={[
          { href: "/blog/valentines-day-email-campaign", label: "Valentine's Day: the full 7-day plan" },
          { href: "/blog/flash-sale-email-sequence", label: "How to run a 48-hour flash sale" },
          { href: "/blog/black-friday-email-sequence", label: "Black Friday email sequence" },
          { href: "/blog/launch-playbook", label: "The Launch Playbook" },
        ]}
      />
    </>
  );
}
