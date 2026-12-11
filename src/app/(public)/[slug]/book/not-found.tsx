import BackToBusinessButton from "@/components/BackToBusinessButton";
import NotFoundView from "@/components/NotFoundView";
import { ButtonLink } from "@/components/landing/LinkComponents";

// Shown when the serviceId in /<slug>/book?serviceId=... doesn't exist or
// belongs to another business.
export default function ServiceNotFound() {
  return (
    <NotFoundView
      tileLabel="No service"
      title="This service isn't available"
      description="It may have been renamed or removed, or the link is incomplete. Pick a service from the business's page to book."
      actions={
        <>
          <BackToBusinessButton label="See available services" />
          <ButtonLink href="/" size="md" variant="default">
            Go to Teamlypro
          </ButtonLink>
        </>
      }
    />
  );
}
