/**
 * Competitor pricing facts used on the homepage comparison and /compare.
 * Source notes, URLs and access dates live in docs/competitor-research.md.
 * Keep both in sync, and only state numbers that appear there.
 */

export const PRICING_CHECKED_ON = "December 2026";

export type Competitor = {
  name: string;
  freePlan: string;
  paidPricing: string;
  bookingFees: string;
  /** Shown in the short homepage table */
  featured?: boolean;
};

export const competitors: Competitor[] = [
  {
    name: "Calendly",
    freePlan: "Yes, 1 event type and 1 calendar",
    paidPricing:
      "$10/seat/mo (Standard). Team scheduling needs Teams at $16/seat/mo",
    bookingFees: "None",
    featured: true,
  },
  {
    name: "Cal.com",
    freePlan: "Yes, for 1 user only",
    paidPricing: "Teams $12/user/mo billed yearly ($16 monthly)",
    bookingFees: "None",
    featured: true,
  },
  {
    name: "Fresha",
    freePlan: "No, 7-day trial",
    paidPricing: "$14.95 per bookable team member/mo (Team plan)",
    bookingFees:
      "20% of a new marketplace client's first appointment ($6 minimum)",
    featured: true,
  },
  {
    name: "Booksy",
    freePlan: "No, 14-day trial",
    paidPricing: "$29.99/mo + $20/mo per extra staff member",
    bookingFees: "Boost: 30% of a new client's first visit (capped at $100)",
    featured: true,
  },
  {
    name: "Square Appointments",
    freePlan: "Yes, $0 per location",
    paidPricing: "Plus $49/location/mo, Premium $149/location/mo",
    bookingFees: "Card processing, e.g. 2.6% + 15¢ in person on Free",
    featured: true,
  },
  {
    name: "Acuity Scheduling",
    freePlan: "No, 7-day trial",
    paidPricing: "$16–$69/mo depending on plan and staff calendars (1 to 36)",
    bookingFees: "None",
    featured: true,
  },
  {
    name: "Vagaro",
    freePlan: "No, 30-day trial",
    paidPricing: "From $30/mo for 1 calendar, more for extra calendars",
    bookingFees: "Payment processing; optional platform fee up to 3%",
  },
  {
    name: "Setmore",
    freePlan: "Yes, up to 4 users",
    paidPricing: "Pro $5/user/mo billed yearly ($12 monthly)",
    bookingFees: "None",
  },
  {
    name: "SimplyBook.me",
    freePlan: "Yes, 10 bookings/mo and 1 provider",
    paidPricing: "€11.90–€59.90/mo, capped by bookings and providers",
    bookingFees: "None",
  },
];

export const teamlypro: Competitor = {
  name: "Teamlypro",
  freePlan: "Yes, everything. No limits on staff or bookings",
  paidPricing: "$0. Optional paid setup and integration services",
  bookingFees: "None",
};
