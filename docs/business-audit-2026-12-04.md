# AI BirdView business audit: December 4, 2026

Sources: the production database, the Search Console export (Sep 4 to Nov 30), Resend's send log (Nov 6 to Dec 4), the live
site, the code, and competitors' own pricing pages (checked Dec 4).

## 1. The short version

- **AI BirdView has made $0.** 835 tools were submitted by 650 founders. 7 people opened a checkout and nobody paid.
  Stripe runs in live mode, so payments could have gone through.
- **There is less traffic than the impressions suggest.** About 10,000 Google impressions a day turn into about 22 clicks a
  day, roughly 650 visits a month. Half of all impressions come from people searching "google translate", who never click.
  An average founder listing gets almost no visits: the 418 listings that founders submitted got 52 Google clicks between
  them in three months.
- **The only thing on sale is speed**, for a listing founders get free anyway and that sends them almost no traffic. That
  is why $9 doesn't sell.
- **Visitors earn nothing.** There are no affiliate links and no ads, and the footer "Subscribe" form doesn't save anything.
- **Founders are the demand that is real.** Submissions grew from 12 a week in early October to 217 in the week to
  December 4. For the next three months the money comes from founders. Visitors become a money source only once traffic is
  about ten times higher.

## 2. What I found

### Money

| Measure | Value |
|---|---|
| Revenue the site has recorded, ever | $0 |
| Tools submitted | 835 (430 approved, 353 pending, 52 rejected) |
| Unique founders (by email) | 650, of which 427 use a company domain |
| Checkouts opened | 7, all for the $9 same-day review; 0 paid. All 7 Stripe sessions are live-mode |
| Featured placements sold | 0 |
| Listing owners who have ever signed in | 12 (there are 425 owner records) |
| Submissions from people who submitted 2 or more tools | 351 of 835 (42%), mostly agencies and submission services |

Submissions per week, last 10 weeks (week ending): Oct 2: 12, Oct 9: 16, Oct 16: 22, Oct 23: 31, Oct 30: 77,
Nov 6: 91, Nov 13: 96, Nov 20: 86, Nov 27: 144, Dec 4: 217.

### Traffic (Search Console, Sep 4 to Nov 30)

- 684 clicks from 468,000 impressions. From Nov 25 to Nov 30: 22.6 clicks a day.
- 233,000 impressions (half) are the query "google translate", which gave 81 clicks.
- Tool pages: 448 clicks over 837 pages. 658 of those pages got impressions and no clicks.
- Founder listings: 418 live, 107 got any impression, 52 clicks in total.
- Pages about tools that have affiliate programs (ElevenLabs, HeyGen, Runway, Cursor, Surfer, PhotoRoom and others):
  100 pages, 46 clicks in three months. The buying guides sit on Google pages 3 to 6 (note takers at position 40,
  headshots 44, small business 35).
- The bright spot: tool pages rank on page one for the tool's own name (yila ai at 5.7, moveframe 6.3, ezenhancer 6.6,
  tunesplit 8.9). For a founder, a third-party page that shows up when people search their brand is real value, and it is
  something you can honestly sell.

### Trust problems that block sales

1. The homepage claims **"140k monthly readers"** and a **"24hr median review time"**. In reality there are about 650
   Google visits a month and a 30-day free queue. Both are template defaults (the `stats` setting, with fallbacks in
   `src/app/(public)/page.tsx`) that were never updated. Selling featured slots against an audience you don't have invites
   refunds and chargebacks, and it is false advertising.
2. 377 tools show star ratings that add up to **6,434 "reviews"**. The database holds **7** real visitor reviews; the rest
   were set when the tools were imported. The structured data only counts real reviews, so Google's review snippets are
   fine, but visitors and founders see the invented counts.
3. **All 1,744 tools carry the "Verified" badge**, so it means nothing and can't be part of an offer.
4. The footer **"Subscribe" form posts to `#`**. Every email typed there is lost, and the visitor thinks they subscribed.
5. The footer Twitter and LinkedIn links go to twitter.com and linkedin.com, not to AI BirdView profiles.

### Blind spots

- **No analytics and no outbound click tracking.** You can't tell a founder how many people saw or clicked their listing,
  and you can't tell which pages earn.
- **Resend open and click tracking is off.** All 2,335 emails since Nov 6 show only "delivered", so there is no way to see
  whether founders read the upsell emails.
- **The go-live email has no offer and no badge.** 242 founders got "your tool is live", the moment they are happiest with
  you, and were offered nothing.
- **Email volume is climbing with submissions**: about 135 emails a day in December, a quarter of them admin alerts (one per
  submission). Check that the Resend plan covers it, or move admin alerts to a daily digest.

### The October plan

`docs/financial-model-24m.csv` projected $1,980 in November from 8,000 sessions and 12 paid listings. The actual month had
593 Google clicks and no paid listings. Visits from outside Google aren't measured, but even allowing for them the model's
traffic was several times too high, so don't plan from it.

## 3. Competitors

Live submit and pricing pages, read on Dec 4, 2026. Where a page blocked automated reading, the figure comes from a dated
third-party copy (marked *); most of those copies come from SaaSCity, which runs a competing directory, so treat them as
unverified. Audience numbers are each site's own claim.

| Site | Free route | Pay to skip the queue | Featured, ads, newsletter | Other paid offers | Audience it claims |
|---|---|---|---|---|---|
| There's An AI For That | None open (one free pick a month from an X thread) | $49 "low traffic" plan, 1-2 days | $437 plan with estimated 700-10,000+ clicks and a newsletter slot | Ad credit if you launch there first | 4.5M+ visitors, 1.8M+ newsletter |
| Futurepedia | Submit pages return 404 | n/a | *$497 listing with a 1,000-click guarantee and a newsletter feature | n/a | 700,000+ professionals |
| Toolify | *None | *$99, live in 48h | *Pay per click: $100 for 500 clicks | n/a | *5.1M+ visits |
| TopAI.tools | *None | *$47, live in 48h | *$229: 7 days featured plus category priority | Paid listing updates | "1M+" users |
| Dang.ai | Up to 4 weeks, and you must link back to them | $49 (about 4 days); Pro $49 then $19/month | Sidebar $150/month | Deal codes | 590K visitors (GA, Nov 2026); 180-230 clicks a day per paid slot |
| aitoolsdirectory.com | Yes, wait not stated | $99, live in 3 days | #1 slot $499/30 days, top row $299/30 days | n/a | not stated |
| ToolPilot / AI Scout | Up to 60 days, and you must link back | $99 (within 7 days); Premium $199, then $39/month | Banners $199/month | Guest post $299 | not stated |
| OpenTools | None (paid subscription) | n/a | 4 days on the homepage plus X and LinkedIn posts | n/a | 783K visitors, 50,000+ newsletter |
| SaaSHub | Yes, manual approval | None | Featured $99/month, with an estimate of 17-31 referrals a month | n/a | 564,000+ visits |
| Uneed (launch site) | Launch date 50+ days out; needs upvotes to stay listed | $19.99 (about 14 days); $39.99 pick your date | Premium spot $249/month; newsletter $249 an issue | Public review $197; submit to 100+ directories $249 | 200K+ visitors; 22,000 a month sent to products |
| Fazier (launch site) | *Within 30 days, badge or link required | $29 / $49 | $99 pinned 15 days; newsletter slot $39 | n/a | 1M+ visits |
| Microlaunch (launch site) | Free queue | $39 pick any date | $79 adds X and Reddit posts | Launch to 50 directories $149; review plus plan $299 | 30k+ visitors |
| Twelve.tools | Within 72h, link back required | $36, within 24h, no link back needed | Homepage features in Pro | n/a | not stated |
| TinyLaunch (launch site) | Free queue | $39 | Top spot $30/week; mid-feed $15/week kept up until clicks cost $1 | Public review $399 | not stated |
| BetaList | None: all submissions paid | Priority price after sign-in | *Boost $99/week | n/a | 500,000+ page views, 70,000+ newsletter |
| Launching Next | About 3 months | $49 or $99 (its pages disagree), within 1 business day | Newsletter, tweet and homepage priority | n/a | 5,000+ newsletter |
| FutureTools | Free, hand-picked | None | Featured week, banners, newsletter (prices by email) | n/a | 250,000+ newsletter |
| Product Hunt | Free | No paid launch | Ads from about $35-80 per 1,000 views, $250 minimum | Bans paying for upvotes | 42% newsletter open rate |
| **AI BirdView** | **30 days, no conditions, 89% of reviewed tools approved** | **$9, same day** | **$19/week to $49/month, homepage only** | **none** | **"140k readers" (real: about 650 Google visits a month)** |

Services that submit a tool to 50-100+ directories charge founders $99-$299 (ListingBott $299, Uneed $249, Microlaunch
$149, AI Directories $99-$199, BoostMyTool $37). Some of them pay paid directories' fees on their clients' behalf.

What this says:

1. **Free is the real competitor.** The big directories have no open free route. The ones that keep one make it cost
   something: a 50-day to 3-month wait, a required link back, or an upvote threshold. At AI BirdView the free route gets the
   same page and link as a paid one 30 days later, so the $9 buys only those days.
2. **Price is not what stops people.** Skipping the queue costs $20-$49 on launch sites and $47-$99 on AI directories, and
   featured spots run $99-$499 a month. AI BirdView is at or below the bottom of every range.
3. **What sells at $99 and up is proof of clicks**: Dang publishes Google Analytics numbers and clicks per slot, SaaSHub
   estimates referrals, Futurepedia guarantees 1,000 clicks, TinyLaunch keeps a slot up until clicks cost $1. AI BirdView
   can't show a single click today.
4. **Written reviews sell on their own for $197-$399** (Uneed, ToolPilot, Microlaunch, TinyLaunch). AI BirdView's 198
   guides and reviews are exactly this kind of inventory, and its tool pages already rank for tools' own names.
5. **Don't copy the "pay for a dofollow link" or "link back to get listed" models.** Google's spam policies name
   "exchanging money for links" and "excessive link exchanges" as link spam. A penalty would cost the only traffic the site
   has. Make free slower or plainer instead, and mark every paid placement `rel="sponsored"`.
6. **Founder reports on paid directories are skeptical** (one spent about $500 and got 100-200 visitors and no sales). Sell
   what you can show, not traffic you can't.

## 4. Why nobody pays

1. **The offer sells the wrong thing.** Founders submit to directories for a backlink, launch visibility and being found in
   Google and AI search. AI BirdView gives all three away free and sells only "faster".
2. **There is no proof.** Nothing on /submit shows what a listing gets. Founders who check find a young site, and the
   "140k readers" claim makes the rest harder to believe.
3. **Many submitters are not buyers.** 42% of submissions come from bulk senders ("Li Like" sent 28, "Ethan Parker" 15)
   who submit to dozens of directories at once and never pay for speed. The buyers are the roughly 480 founders who submitted one tool.
4. **Nothing earns from visitors**, so every visit is free to serve and pays nothing back.

## 5. The plan

### Step 1, this week: fix trust and measurement

Nothing sells while the site claims an audience it doesn't have, and nothing can be proven without numbers.

1. **True homepage numbers.** Replace "140k monthly readers" and "24hr median review time" with counts the site can back:
   tools listed (1,744), buying guides (198), founders who listed a tool (650+). Computed from the database, not typed into
   the `stats` setting. Files: `src/app/(public)/page.tsx`.
2. **Real review counts only.** Show the visitor reviews that exist; stop showing the imported `ratingCount` as "reviews".
   Files: `ToolCard.tsx`, `FeaturedShowcase.tsx`, `tools/[slug]/page.tsx`, the tool OG image.
3. **"Verified" means claimed.** Show the badge only on listings with an active owner. That gives founders a reason to
   claim, and claiming is the door to every paid upgrade. Files: `approve-submission.ts` (stop setting it on approval), the
   badge components.
4. **A signup that works.** Double opt-in, saved in the database, in the footer and inside guides. The weekly email it
   feeds is the asset every big directory sells.
5. **First-party stats.** Count tool page views and "Visit" clicks per tool per day (bots filtered), with the click sent in
   the background so the link itself stays a plain link. Show owners their numbers in `/account`.
6. **Resend open and click tracking on**, so the upsell emails can be judged.

### Step 2, weeks 1 to 2: a founder offer worth paying for

Stop selling "faster" on its own. Sell what founders can see: placement where visitors actually land (tool pages get 65%
of Google clicks; the homepage gets almost none), a review that shows up when people search their name, and a report of
views and clicks.

| Package | Price | What the founder gets | Market reference |
|---|---|---|---|
| Free listing | $0 | Reviewed within 30 days; the standard page | Others: 50 days to 3 months, or link back required |
| **Launch** (replaces the $9 review) | **$29 once** | Live within 24 hours (refund if not listed); top of "Just added" and first in its category for 7 days, marked as a sponsored launch; a mention in the weekly email; an optional "Launched on AI BirdView" badge; a 30-day views and clicks report | $20-$49 on launch sites, $47-$99 on AI directories |
| **Spotlight** (replaces "Featured this week") | **$49 a month** | The homepage grid, the top of its category page, and a "Sponsored alternative" card on the most-visited tool pages in its category; a monthly click report. Add a click guarantee once a month of tracking shows what a slot delivers | $99-$499 a month, sold with click numbers |
| **Sponsored review** | **$149 once** | A full review in the site's usual format, written by the editors, labeled sponsored and keeping the cons; linked from the tool page and the matching category guides | $197-$399 |

Every paid placement is labeled and its links carry `rel="sponsored"`. Free listings keep their editorial link as they
have it now.

Around the packages:

- **/submit shows proof, not claims**: listings appear on Google's first page for the tool's own name (Yila AI around
  position 6, Moveframe 6, EzEnhancer 7), with a sample report once tracking runs.
- **The go-live email** (the happiest moment: about 260 a month now, and rising) offers Spotlight and the review, and
  includes the badge code.
- **One email to the 650 founders already in the database**: the Launch package at an introductory $19 for 14 days.
- **Agencies and submission services** (42% of submissions) get the current $9 as a per-listing fast lane. It fits
  businesses that resell directory submissions, and some of them already pay directory fees for their clients.
- **The makers' digest**: an opt-in box on the submit form. 650 or more founders a month pass through it, and founders are
  the audience that AI and developer tools pay to reach.
- **Check after 30 days.** If fewer than 1% of submitters buy anything, make the free route slower (others use 50 to 90
  days) or move to paid-only listings like There's An AI For That and BetaList.

### Step 3, weeks 2 to 4: start earning from visitors

- **Affiliate links.** Join the programs in the affiliate table below, add an affiliate URL field to tools, use it on the
  "Visit" buttons with `rel="sponsored"`, and add a disclosure line on pages that carry one. Expect close to nothing until
  the buying guides reach Google's first page; they sit on pages 3 to 6 today.
- **A weekly email**: new tools, price changes and shutdowns, which the blog already tracks. Sponsorship becomes sellable
  at a few thousand subscribers.
- **No display ads yet.** Below roughly 20,000 sessions a month they pay a few dollars and slow every page.

### Step 4, months 2 to 3: give listings a reason to be paid for

- **A launch board.** Each new listing gets a launch day, visitors upvote, and the top three of the day or week get a
  badge. Founders bring their own audience to vote, and the badges they put on their sites link back to AI BirdView,
  which builds the authority that brings search traffic. Paid launches choose their date.
- **Monthly owner reports**: "Your listing had X views and Y clicks to your site this month", with the upgrade link.
- **A recurring plan for owners** once the reports show real numbers.

## 6. What to expect

These are targets to test against, not forecasts. They assume about 650 submissions a month, the pace of the last
four weeks:

- Launch at $29: 2% of submitters is about $380 a month; 4% is about $750.
- Spotlight at $49 a month: 4 to 8 founders is $200 to $400.
- Sponsored reviews at $149: 1 to 3 a month is $150 to $450.
- The one-off email to 650 founders, 2% to 4% buying the $19 introductory Launch: $250 to $500 once.
- Affiliate income: close to $0 for two to three months.

So a realistic goal is **$700 to $1,600 a month by March**. That is small, but it is the first revenue, and it shows what
founders will pay for. The upside after that depends on traffic: the same packages are worth several times more once the
guides reach Google's first page and the reports show real click numbers.

## 7. Decisions only you can make

1. The prices (or take the defaults above).
2. Affiliate programs need your name, tax and payout details, so the sign-ups are yours. The table below ranks them.
3. One email to the 650 existing founders with the launch offer. They gave their address so we could contact them about
   their listing; an offer for that listing, with an unsubscribe link, fits that.

## Appendix A: affiliate programs worth joining (checked Dec 4, 2026)

About 45 of the 60 tools checked run a program a content site can join. Terms come from each vendor's own page unless
marked. Ranked for a site of this size, by what your guides already cover:

| # | Program | Terms | Notes | Page |
|---|---|---|---|---|
| 1 | Murf | 20% for 24 months, 90-day cookie | Open to anyone | murf.ai/partner-with-us/affiliate |
| 2 | ElevenLabs | 22% for 12 months | PartnerStack; possible ID check | elevenlabs.io/affiliates/terms |
| 3 | Synthesia | 25% for 12 months, 60-day cookie | $30 payout floor | synthesia.io/terms/affiliate-terms |
| 4 | Webflow | 50% of the first year, 90-day cookie | Bloggers eligible; publish within 30 days | webflow.com/affiliates |
| 5 | Framer | 50% for 12 months, 90-day cookie | $200 payout floor | framer.com/legal/affiliates |
| 6 | Hostinger | Up to 40% of the first purchase (60% on 1-month AI Builder plans) | Wants about 1,000 visitors; $100 and 3 sales to cash out | hostinger.com/affiliates/faqs |
| 7 | Lovable | Up to $100 per first-time subscriber | The one coding tool with a publisher program | lovable.dev/affiliates |
| 8 | FreshBooks | Up to $200 per paid subscriber | For the accounting guides | freshbooks.com/affiliates |
| 9 | Fliki | 30% for the customer's lifetime | $50 floor; no coupon sites | fliki.ai/affiliate-program |
| 10 | HeadshotPro | 30%, 60-day cookie | $25 floor, paid every 15 days | headshotpro.com/affiliate |
| 11 | Aragon AI | 30% of the first payment | $100 floor | aragon.ai/affiliate |
| 12 | Fireflies | Up to 30% for 12 months, 90-day cookie | Open signup | fireflies.ai/affiliate |
| 13 | tl;dv | 25% of referred payments, link never expires | No approval step | tldv.io/ambassador-program |
| 14 | Zoho | 15-20% for 12 months, 90-day cookie | $100 floor | zoho.com/affiliate |
| 15 | Descript | $25 per new subscriber | Brand-fit review | descript.com/affiliate-terms |

Next tier: Pictory (40% of the first payment), Durable, HubSpot (30% for a year, 180-day cookie), Make and n8n.

**These pay a blog nothing:** HeyGen (creators with 5K+ followers only, "no SEO or blog-only promotion"), Notion (closed to
new affiliates), Leonardo (closed April 7, 2026), remove.bg (ended), Perplexity, Cursor, Midjourney, Pika, Replit,
Zapier, OpenAI and Anthropic.

**Watch-outs:** payout floors that take a small site months to reach (Framer $200; Hostinger, Aragon and Make $100);
Semrush and Hostinger want about 1,000 monthly visitors; many programs ban coupon or "deal" pages and brand-keyword ads.

**Disclosure:** a plain line near the first recommendation and before the first "Visit" link ("We earn a commission if you
buy through some links on this page"), not only in the footer; `rel="sponsored"` on every affiliate link and button.
Unverified rates (Canva, QuillBot, Copy.ai, Wix, Kling, Clay, Jasper's current status) need checking in each dashboard
after approval.
