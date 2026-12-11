import NotFoundView from "@/components/NotFoundView";
import { ButtonLink } from "@/components/landing/LinkComponents";

export default function AppointmentNotFound() {
  return (
    <NotFoundView
      tileLabel="No appointment"
      title="We couldn't find this appointment"
      description="The link may be incomplete. Open it again from your confirmation email, or contact the business directly."
      actions={
        <ButtonLink href="/" size="md" variant="default">
          Go to Teamlypro
        </ButtonLink>
      }
    />
  );
}
