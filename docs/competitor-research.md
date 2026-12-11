# Competitor pricing research

Accessed: **2026-12-10**. US prices in USD unless stated. Pricing changes often, so re-check the
sources before publishing new numbers. Where an official page was ambiguous or geo-localized, the
note says so and lists the third-party source used to cross-check.

Used by: `src/components/landing/SectionComparison.tsx` and `src/app/(public)/compare/page.tsx`.
Keep those two files in sync with this document.

## Summary table

| Tool | Free plan | Paid team pricing | Commission / marketplace fees | How they make money |
| --- | --- | --- | --- | --- |
| **Calendly** | Yes. 1 event type, 1 calendar connection | Standard $10/seat/mo, Teams $16/seat/mo (annual discounts of 17–20% advertised); round-robin/team scheduling needs Teams | None | Per-seat subscriptions |
| **Cal.com** | Yes, for **1 user** only ("Individuals") | Teams $12/user/mo billed yearly or $16 monthly; Organizations $28/$37 | None | Per-seat subscriptions |
| **Square Appointments** | Yes. $0 per location, Square says unlimited staff calendars | Plus $49/location/mo, Premium $149/location/mo | None on bookings | Card processing: Free plan 2.6% + 15¢ in person, 3.3% + 30¢ online |
| **Fresha** | **No** (7-day trial). The "free" model is gone | Independent $19.95/mo (1 bookable member); Team $14.95 per bookable member/mo (USD per third-party, official page shows local currency) | One-time fee on new clients from the Fresha marketplace (pricing page: 20%, $6 minimum) | Subscriptions + marketplace fee + payment processing + add-ons |
| **Booksy** | No (14-day trial) | $29.99/mo + $20/mo per additional staff | "Boost": one-time 30% fee on a Boost client's first visit, capped at $100 | Subscription + Boost + payment processing (2.49–2.69% + fees) |
| **Vagaro** | No (30-day trial) | From $30/mo for 1 calendar (intro rate $23.99 for 6 months); more calendars cost more | No marketplace commission | Subscription + payment processing + add-ons (e.g. payroll $34/mo + $5/employee) |
| **Setmore** | Yes, up to 4 users | Pro $5/user/mo billed annually, $12/user/mo monthly | None | Per-user subscriptions |
| **SimplyBook.me** | Yes, 10 bookings/month, 1 provider | Basic €11.9–13.9/mo (100 bookings, 5 providers); Standard €24.9–29.9 (500 bookings, 15 providers); Premium €49.9–59.9 (2,000 bookings, 30 providers) | None | Subscriptions capped by bookings and providers + add-ons |
| **Acuity Scheduling** | **No** (7-day trial) | Starter $16–20/mo (1 calendar), Standard $27–34/mo (up to 6), Premium $55–69/mo (up to 36) | None | Subscriptions tiered by staff calendars |
| **Teamlypro** | **Yes, everything.** Unlimited team members, services and bookings | $0 | None | Optional paid setup and integration services |

## Notes per competitor

### Calendly
- Source: https://calendly.com/pricing (accessed 2026-12-10)
- Free: "Always free". 1 event type, 1 calendar connection.
- Standard: $10/seat/mo, "Save 17%" annually. Unlimited event types, no round-robin.
- Teams: $16/seat/mo, "Save 20%" annually. Adds round-robin and team scheduling.
- Enterprise: starts at $15k/yr.
- Seats are needed for anyone who hosts meetings.

### Cal.com
- Source: https://cal.com/pricing (accessed 2026-12-10)
- Individuals: $0 ("Free forever"), **1 user**, with no team features (round-robin, collective events).
- Teams: $12/user/mo billed yearly, $16 monthly. Organizations: $28 yearly, $37 monthly. Enterprise: custom.

### Square Appointments
- Source: https://squareup.com/us/en/appointments/pricing (accessed 2026-12-10)
- Free: $0/mo per location. Plus: $49/mo per location. Premium: $149/mo per location.
- Processing on Free: 2.6% + 15¢ in person, 3.3% + 30¢ online. Plus: 2.5% + 15¢ / 2.9% + 30¢.
- Square's pages say Free includes unlimited staff calendars. Some third-party guides (Koalendar,
  Capterra) describe Free as solo-only, which conflicts with Square. **Treat Square as a genuine free
  option** and compare fairly: they monetize through card processing and paid tiers.

### Fresha
- Official pricing: https://www.fresha.com/pricing (accessed 2026-12-10). It showed prices in local
  currency (CRC) for our fetch location: Independent CRC 4,500/mo, Team CRC 3,000 per bookable team
  member/mo, Enterprise custom (20+ members), 7-day trial, **no free plan**.
- Pricing update page: https://www.fresha.com/pricing-update
- Marketplace new client fee: https://www.fresha.com/help-center/knowledge-base/billing-and-fees/101357-about-the-marketplace-new-client-fee
  It's a one-time percentage of the first appointment for brand-new clients from the marketplace,
  with a minimum and a cap. There's no fee on returning clients or on bookings from your own
  links, website, Instagram or Facebook. Until 31 Dec 2026 it may also apply when a client finds
  you on the marketplace and then books elsewhere.
- Fresha's pricing page comparison table (via search snippet) and GlossGenius
  (https://glossgenius.com/blog/fresha-pricing, dated 2026-11-10): **20% one-time commission, $6
  minimum**. USD subscription: **$19.95/mo Independent, $14.95 per bookable team member/mo Team**.
  Card processing: 2.29% + $0.20 in person, 2.79% + $0.20 online.
- Fairness note: Fresha was historically marketed as "free" (no subscription). As of late 2026 it
  charges a per-member subscription, plus marketplace and payment fees.

### Booksy
- Source: https://biz.booksy.com/en-us/pricing (accessed 2026-12-10)
- $29.99/mo + tax, plus $20/mo per additional staff member. 14-day trial, no card needed.
- Boost: one-time 30% fee on a Boost client's first visit, capped at $100. There's no commission on
  marketplace bookings when Boost is off.
- Processing: 2.69% + $0.30 (mobile/keyed), 2.49% + $0.10 (card reader), 2.49% + $0.20 (tap to pay).

### Vagaro
- Source: https://www.vagaro.com/pro/pricing (accessed 2026-12-10)
- Standard: $30/mo for 1 calendar (intro $23.99/mo for the first 6 months). There's also a "Free with
  credit card processing" plan: $30/mo that can drop to $0 when you process enough, and it can add
  a platform fee of up to 3% on client transactions.
- Multi-location: add up to 7 calendars for $10 each, then unlimited at no extra cost. 30-day trial.
- No marketplace commission.

### Setmore
- Source: https://www.setmore.com/pricing (accessed 2026-12-10). The page was ambiguous; it was
  cross-checked with https://toolradar.com/tools/setmore/pricing and
  https://koalendar.com/blog/setmore-pricing
- Free: up to 4 users. Pro: $5/user/mo billed annually, $12/user/mo monthly, unlimited users.

### SimplyBook.me
- Source: https://simplybook.me/en/pricing (accessed 2026-12-10, EUR shown)
- Free: 10 bookings/month, 1 provider. Basic €13.9 monthly / €11.9 annual (100 bookings, 5
  providers). Standard €29.9 / €24.9 (500, 15). Premium €59.9 / €49.9 (2,000, 30).

### Acuity Scheduling (Squarespace)
- Source: https://acuityscheduling.com/pricing (accessed 2026-12-10)
- "Acuity doesn't offer free appointment scheduling at this time." 7-day trial.
- Starter $16/$20 (1 calendar), Standard $27/$34 (up to 6), Premium $55/$69 (up to 36). The lower
  price is annual billing (page advertises "Save 20%").
- Third-party pages (G2, Capterra) list older names and prices (Emerging/Growing/Powerhouse,
  Powerhouse $49/$61). The official page above takes precedence.

## Claims we make on the site (and why they're defensible)

- "Free forever, no per-seat pricing, no booking commission, no card required." This is our own
  model, confirmed with the owner.
- "Per-seat plans from $10–16/user/mo for team features." Calendly Standard is $10/seat and Teams
  is $16/seat. Cal.com Teams is $12 yearly or $16 monthly per user.
- "Marketplace fees on new clients: Fresha (20% on first visit, min $6), Booksy Boost (30%, capped at
  $100)." These are official pricing pages.
- "Cal.com free plan is for a single user." This is the official page.
- "Acuity has no free plan." This is the official page.
- Square: we explicitly say Square has a free plan, and that it earns money on card processing.

## What Teamlypro doesn't do yet (don't claim it)
- Online payments or deposits, SMS reminders, Google/Outlook calendar sync, waitlists, marketplace,
  POS, and inventory.
- The `maxAppointmentsPerDay` / `maxAppointmentsPerEmployee` settings exist in the admin form but
  aren't enforced in slot calculation yet.
