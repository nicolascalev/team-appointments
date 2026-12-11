"use client";

import { Group, Pagination } from "@mantine/core";
import Link from "next/link";

type BlogPaginationProps = {
  /** Total number of pages (Payload's `totalPages`). */
  total: number;
  /** Current page, 1-based (Payload's `page`). */
  value: number;
  /** Base path of the listing, e.g. "/blog". */
  basePath?: string;
  /** Element id to scroll to after navigating. */
  anchor?: string;
};

/**
 * Pagination rendered as real links (`?page=N`), so every page is crawlable,
 * shareable and works with middle-click. The page itself reads `?page` on the
 * server and fetches that page from Payload.
 */
function BlogPagination({
  total,
  value,
  basePath = "/blog",
  anchor = "latest",
}: BlogPaginationProps) {
  if (total <= 1) return null;

  const href = (page: number) =>
    `${basePath}${page > 1 ? `?page=${page}` : ""}#${anchor}`;

  const linkTo = (page: number) =>
    page >= 1 && page <= total && page !== value
      ? { component: Link, href: href(page) }
      : {};

  return (
    <Group justify="center" mt="xl">
      <Pagination
        total={total}
        value={value}
        withEdges
        getItemProps={(page) => linkTo(page)}
        getControlProps={(control) => {
          switch (control) {
            case "first":
              return linkTo(1);
            case "previous":
              return linkTo(value - 1);
            case "next":
              return linkTo(value + 1);
            case "last":
              return linkTo(total);
          }
        }}
      />
    </Group>
  );
}

export default BlogPagination;
