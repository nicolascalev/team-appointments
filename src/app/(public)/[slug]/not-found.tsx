import NotFoundView from "@/components/NotFoundView";
import { AnchorLink, ButtonLink } from "@/components/landing/LinkComponents";
import { IconArrowRight } from "@tabler/icons-react";

// Shown when /<slug> matches no business. Every unknown one-segment URL lands
// here too (e.g. /pricng), so the copy covers both cases.
export default function BusinessNotFound() {
  return (
    <NotFoundView
      tileLabel="No business"
      title="We couldn't find this booking page"
      description="If you followed a business's booking link, it may have a typo, or the business may have changed it. Ask them for their current link."
      actions={
        <>
          <ButtonLink
            href="/"
            size="md"
            rightSection={<IconArrowRight size={16} />}
          >
            Go to Teamlypro
          </ButtonLink>
          <ButtonLink href="/register" size="md" variant="default">
            Create your free booking page
          </ButtonLink>
        </>
      }
      hint={
        <>
          Own this business?{" "}
          <AnchorLink href="/login" size="sm">
            Log in
          </AnchorLink>{" "}
          to find your team&apos;s booking link.
        </>
      }
    />
  );
}
