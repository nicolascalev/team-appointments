import LegalLayout from "@/components/landing/LegalLayout";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy | Teamlypro",
  description:
    "What data Teamlypro collects, why, who we share it with and the choices you have. Plain-English privacy policy for businesses and their clients.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy policy"
      intro="Teamlypro is free scheduling software for teams. This policy explains what information we collect, why we collect it, who helps us process it, and the choices you have. We've tried to keep it short and readable."
    >
      <h2>Who this policy covers</h2>
      <p>
        In this policy, &quot;Teamlypro&quot;, &quot;we&quot; and &quot;us&quot;
        mean the operator of teamlypro.com. It covers three groups of people:
      </p>
      <ul>
        <li>
          <strong>Account holders</strong>: business owners, admins and team
          members who sign up and use Teamlypro.
        </li>
        <li>
          <strong>Clients</strong>: people who book an appointment with a
          business through a Teamlypro booking page.
        </li>
        <li>
          <strong>Visitors</strong>: anyone browsing our website, reading our
          blog or sending us a message.
        </li>
      </ul>
      <p>
        For client bookings, the business you book with decides what happens
        with your appointment and is responsible for it (the
        &quot;controller&quot;). Teamlypro stores and processes that information
        on the business&apos;s behalf (as a &quot;processor&quot;). For account
        and website data, we are the controller.
      </p>

      <h2>What we collect</h2>
      <h3>When you create an account</h3>
      <ul>
        <li>
          Your name, email address and password (stored only as a secure hash).
        </li>
        <li>Optionally, your phone number and a profile photo.</li>
        <li>
          Teams you create or join, your role (admin or member), your bio,
          working hours, time off and the services you perform.
        </li>
      </ul>
      <h3>When you set up a business</h3>
      <ul>
        <li>
          Business name, booking page address, category, description, location,
          contact email and phone, timezone and logo.
        </li>
        <li>
          Business hours, services (name, description, duration, buffer, price
          and currency) and booking settings such as minimum notice and
          cancellation policy.
        </li>
        <li>Email addresses of people you invite to your team.</li>
      </ul>
      <h3>When a client books an appointment</h3>
      <ul>
        <li>
          The client&apos;s name and email address, plus any phone number or
          notes they choose to provide.
        </li>
        <li>
          The appointment details: service, team member, date, time and status
          (for example confirmed, cancelled or completed).
        </li>
      </ul>
      <h3>When you contact us</h3>
      <ul>
        <li>Your name, email address and the content of your message.</li>
      </ul>
      <h3>Technical information</h3>
      <ul>
        <li>
          Basic technical data that our hosting providers log automatically,
          such as IP address, browser type and request times, used for security
          and troubleshooting.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>
          To run the service: create accounts, show booking pages, calculate
          availability and record appointments.
        </li>
        <li>
          To send transactional emails: booking confirmations, cancellation
          notices, team invitations, password resets and account security
          notices.
        </li>
        <li>To answer your messages and provide support.</li>
        <li>To keep Teamlypro secure, prevent abuse and fix problems.</li>
        <li>To meet legal obligations.</li>
      </ul>
      <p>
        We don&apos;t sell personal information, we don&apos;t use it for
        advertising, and we don&apos;t share client lists between businesses.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We use a small number of trusted service providers to run Teamlypro.
        They only process data on our instructions:
      </p>
      <ul>
        <li>
          <strong>Brevo</strong>: delivers our transactional emails (for example
          booking confirmations and password resets).
        </li>
        <li>
          <strong>DigitalOcean Spaces</strong>: stores uploaded files such as
          profile photos and business logos.
        </li>
        <li>
          <strong>Hosting and database providers</strong>: run our application
          and store its data.
        </li>
        <li>
          <strong>Payload CMS</strong> (hosted separately): powers our blog.
          Reading the blog doesn&apos;t require an account, and we don&apos;t
          send account or booking data to the blog.
        </li>
      </ul>
      <p>
        Within Teamlypro, a client&apos;s booking details are visible to the
        business they booked with: its admins and the assigned team member. We
        may also disclose information if the law requires it, or to protect the
        rights and safety of our users or the public.
      </p>

      <h2>Cookies and local storage</h2>
      <p>
        We use one essential cookie to keep you logged in. We also store your
        light or dark mode preference in your browser. We don&apos;t use
        advertising or cross-site tracking cookies.
      </p>

      <h2>How long we keep data</h2>
      <p>
        We keep account and business data for as long as the account is active.
        Appointment records are kept so businesses can see their booking
        history. If you ask us to delete your account, we&apos;ll delete or
        anonymize your personal data within a reasonable time, unless we need to
        keep some of it to meet legal obligations or resolve disputes. Messages
        you send us are kept as long as needed to help you.
      </p>

      <h2>Security</h2>
      <p>
        Passwords are hashed and never stored in plain text. Data is transferred
        over encrypted connections (HTTPS). No system is perfectly secure, but
        we work to protect your information and will let affected users know if
        a breach puts their data at risk.
      </p>

      <h2>Your rights and choices</h2>
      <p>
        Depending on where you live, you may have the right to access, correct,
        delete or export your personal data, or to object to or restrict how
        it&apos;s used. Account holders can update most of their information in
        their profile and team settings. For anything else, including account
        deletion, <Link href="/contact">contact us</Link>.
      </p>
      <p>
        If you booked an appointment with a business that uses Teamlypro, please
        contact that business first, since they control your booking data.
        We&apos;ll help them respond to your request.
      </p>

      <h2>International transfers</h2>
      <p>
        Our service providers may process data in countries other than yours.
        Where required, we rely on appropriate safeguards for these transfers.
      </p>

      <h2>Children</h2>
      <p>
        Teamlypro accounts are for businesses and their staff, and are not
        intended for children under 16. Clients booking an appointment should be
        old enough to do so where they live, or book with a parent or guardian.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy as Teamlypro changes. We&apos;ll update the
        date at the top and, for significant changes, let account holders know
        by email or in the app.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy? Send us a message through our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalLayout>
  );
}
