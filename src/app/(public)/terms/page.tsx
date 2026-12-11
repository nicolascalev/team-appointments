import LegalLayout from "@/components/landing/LegalLayout";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of service | Teamlypro",
  description:
    "The terms for using Teamlypro, the free team scheduling software, and our optional setup and integration services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of service"
      intro="These terms explain the rules for using Teamlypro. By creating an account or using a Teamlypro booking page, you agree to them. If you don't agree, please don't use the service."
    >
      <h2>1. The service</h2>
      <p>
        Teamlypro is online scheduling software that lets businesses create a
        team, list services, manage availability and accept appointment bookings
        from their clients. The software is provided free of charge. We
        don&apos;t charge per team member, per booking, or a commission on your
        clients.
      </p>
      <p>
        If we ever introduce optional paid features, we&apos;ll tell you in
        advance and never charge you without your clear agreement.
      </p>

      <h2>2. Accounts</h2>
      <ul>
        <li>You must give accurate information and keep it up to date.</li>
        <li>
          You&apos;re responsible for keeping your password safe and for
          everything that happens under your account.
        </li>
        <li>
          If you create a team, you&apos;re responsible for who you invite and
          the roles you give them. Admins can manage the team&apos;s settings,
          services and appointments.
        </li>
        <li>You must be at least 16 years old to create an account.</li>
      </ul>

      <h2>3. Businesses and their clients</h2>
      <p>
        If you use Teamlypro to take bookings, you&apos;re responsible for your
        relationship with your clients, including the services you provide, your
        prices, your cancellation policy and honoring appointments. Teamlypro
        isn&apos;t a party to that relationship.
      </p>
      <p>
        You&apos;re also responsible for having a lawful basis to collect and
        use your clients&apos; information, and for responding to their privacy
        requests. We process client booking data on your behalf as described in
        our <Link href="/privacy">privacy policy</Link>.
      </p>
      <p>
        If you book an appointment through a Teamlypro booking page, your
        appointment is with that business, not with Teamlypro. Questions about
        the appointment, cancellations or refunds should go to the business.
      </p>

      <h2>4. Acceptable use</h2>
      <p>Please don&apos;t use Teamlypro to:</p>
      <ul>
        <li>break the law or help anyone else break it;</li>
        <li>send spam or collect people&apos;s data without permission;</li>
        <li>impersonate another person or business;</li>
        <li>
          upload content that is illegal, harmful, hateful or infringes someone
          else&apos;s rights;
        </li>
        <li>
          interfere with the service, probe it for vulnerabilities without
          permission, or try to access other users&apos; data;
        </li>
        <li>make fake or abusive bookings.</li>
      </ul>
      <p>
        We may suspend or remove accounts or content that break these rules.
      </p>

      <h2>5. Your content</h2>
      <p>
        You keep ownership of the content you add to Teamlypro, such as your
        business details, services, photos and client data. You give us
        permission to store, display and process it only as needed to run the
        service for you (for example, showing your services on your booking
        page).
      </p>

      <h2>6. Our content</h2>
      <p>
        The Teamlypro software, brand, website and blog content belong to us.
        You may not copy, resell or reverse-engineer the service except where
        the law allows it.
      </p>

      <h2>7. Setup and integration services</h2>
      <p>
        We offer optional paid services, such as setting up Teamlypro for your
        business, adding booking to your website or building integrations. These
        are agreed separately: we&apos;ll send you a quote describing the work
        and price, and that agreement applies alongside these terms. Using a
        paid service doesn&apos;t change your free access to the software.
      </p>

      <h2>8. Availability and changes</h2>
      <p>
        We work hard to keep Teamlypro running smoothly, but we can&apos;t
        promise it will always be available or error-free. We may add, change or
        remove features over time. If we ever decide to shut down the service,
        we&apos;ll give account holders reasonable notice and a way to export
        their data.
      </p>

      <h2>9. Disclaimer</h2>
      <p>
        Teamlypro is provided &quot;as is&quot; and &quot;as available&quot;. To
        the extent the law allows, we make no warranties of any kind, including
        that the service will meet your needs or that it will be uninterrupted.
        Please keep your own record of important appointments.
      </p>

      <h2>10. Limitation of liability</h2>
      <p>
        To the extent the law allows, we aren&apos;t liable for indirect or
        consequential losses, such as lost profits, lost bookings or lost data,
        arising from your use of Teamlypro. Because the software is free, our
        total liability for any claim relating to it is limited to the greatest
        extent permitted by law. Nothing in these terms limits liability that
        can&apos;t be limited by law.
      </p>

      <h2>11. Ending your use</h2>
      <p>
        You can stop using Teamlypro at any time. To delete your account,{" "}
        <Link href="/contact">contact us</Link>. We may suspend or close
        accounts that break these terms or put other users at risk.
      </p>

      <h2>12. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. We&apos;ll change the date
        at the top and, for significant changes, notify account holders before
        they take effect. Continuing to use Teamlypro after that means you
        accept the updated terms.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions about these terms? Reach us through our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalLayout>
  );
}
