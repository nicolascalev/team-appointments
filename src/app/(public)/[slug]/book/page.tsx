import { getServiceBookingPageData } from "@/actions/booking";
import { notFound, redirect } from "next/navigation";
import BookServiceClient from "./client";
import { minBookableDateKey } from "@/lib/timezone";

type Params = { slug: string };
type SearchParams = { [key: string]: string | string[] | undefined };

export default async function BookPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<SearchParams>;
}) {
  const { slug } = await params;
  const { serviceId, date } = await searchParams;

  if (!serviceId || typeof serviceId !== "string") {
    return redirect(`/${slug}`);
  }

  const { data: service, error: serviceError } =
    await getServiceBookingPageData(serviceId);

  if (serviceError) {
    return <div>{serviceError}</div>;
  }

  // Unknown service, or a service of a different business than the URL's.
  if (!service || service.team.slug !== slug) {
    return notFound();
  }

  const minDateKey = minBookableDateKey(
    service.team.settings?.minBookingNoticeMinutes ?? 5,
    service.team.timezone
  );

  return (
    <BookServiceClient
      service={service}
      slug={slug}
      minDateKey={minDateKey}
      initialDate={typeof date === "string" ? date : null}
    />
  );
}
