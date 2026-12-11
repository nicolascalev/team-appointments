import { AnchorLink } from "./LinkComponents";
import React from "react";

export type FaqItem = { question: string; answer: React.ReactNode };

const ContactLink = ({
  children = "get in touch",
}: {
  children?: React.ReactNode;
}) => (
  <AnchorLink href="/contact" inherit c="indigo.7">
    {children}
  </AnchorLink>
);

export const homepageFaq: FaqItem[] = [
  {
    question: "Is Teamlypro really free?",
    answer:
      "Yes. Every feature is free for every team: unlimited team members, services and bookings. There are no paid tiers, no per-seat pricing, no booking fees and no commission on your clients. You don't need a credit card to sign up.",
  },
  {
    question: "So how do you make money?",
    answer: (
      <>
        Through optional services. Some businesses want us to set everything up
        for them, add booking to their existing website, or connect Teamlypro
        with other tools they use. We charge for that work. The software itself
        stays free whether you use our services or not. See{" "}
        <AnchorLink href="/pricing" inherit c="indigo.7">
          pricing
        </AnchorLink>
        .
      </>
    ),
  },
  {
    question: "Who is Teamlypro for?",
    answer:
      "Businesses where clients book time with a specific person on a team: barbershops, hair and beauty salons, nail, lash and brow studios, spas, tattoo studios, physio and therapy practices, personal trainers, pet groomers, tutors, car detailers and more. It works for solo pros too.",
  },
  {
    question: "How do my clients book?",
    answer:
      "You share your booking link (teamlypro.com/your-business). Clients choose a service, pick a team member or anyone available, choose an open time and confirm with their name and email. They don't need to download an app or create an account.",
  },
  {
    question: "How does Teamlypro prevent double bookings?",
    answer:
      "Available times are calculated from business hours, each team member's working hours, time off, existing appointments, service durations and buffers. The slot is checked again at the exact moment the client confirms, so two people can't book the same time.",
  },
  {
    question: "Can I set buffers, notice periods and time off?",
    answer:
      "Yes. Every service has its own duration and an optional buffer after it. You can require a minimum booking notice in minutes, hours or days, and block off time for any team member for holidays, breaks or training.",
  },
  {
    question: "Do clients and staff get email notifications?",
    answer:
      "Yes. When a booking is made, the client, the assigned team member and the team admins get a confirmation email. If a client cancels from their confirmation page, the team member and admins are notified.",
  },
  {
    question: "Can you add booking to my existing website?",
    answer: (
      <>
        You can link to your Teamlypro booking page from any website or social
        profile today, for free. If you want booking built right into your site
        or connected to other tools, that&apos;s one of our paid services.{" "}
        <ContactLink>Tell us what you need</ContactLink>.
      </>
    ),
  },
  {
    question: "Does Teamlypro take payments or send SMS reminders?",
    answer: (
      <>
        Not yet. Today Teamlypro handles booking, calendars and email
        notifications. Prices are shown on each service, and clients pay you the
        way they always have. If payments or reminders are a must for you,{" "}
        <ContactLink>let us know</ContactLink>; it helps us decide what to build
        next.
      </>
    ),
  },
  {
    question: "Who owns my client data?",
    answer: (
      <>
        You do. We never sell your data or your clients&apos; data, and we
        don&apos;t run a marketplace that sends your clients to other
        businesses. Read the{" "}
        <AnchorLink href="/privacy" inherit c="indigo.7">
          privacy policy
        </AnchorLink>{" "}
        for the details.
      </>
    ),
  },
];

export const pricingFaq: FaqItem[] = [
  homepageFaq[0],
  homepageFaq[1],
  {
    question: "Are there limits on team members or bookings?",
    answer:
      "No. Add as many team members, services and appointments as your business needs. There's no paid plan to upgrade to.",
  },
  {
    question: "What does a setup or integration project cost?",
    answer: (
      <>
        It depends on what you need. A simple setup of your team, services and
        hours is a small one-off job; custom integrations take longer.{" "}
        <ContactLink>Tell us about your business</ContactLink> and we&apos;ll
        send a clear quote before any work starts.
      </>
    ),
  },
  homepageFaq[7],
  homepageFaq[8],
];
