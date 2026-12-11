import {
  Table,
  TableScrollContainer,
  TableTbody,
  TableTd,
  TableTh,
  TableThead,
  TableTr,
  Text,
} from "@mantine/core";
import { Competitor, competitors, teamlypro } from "./competitors";

/** Pricing comparison table. Facts and sources: docs/competitor-research.md */
function CompetitorTable({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const rows = featuredOnly
    ? competitors.filter((c) => c.featured)
    : competitors;

  const renderRow = (c: Competitor, highlight = false) => (
    <TableTr
      key={c.name}
      className={highlight ? "landing-cream-card" : undefined}
    >
      <TableTd>
        <Text fw={500} size="sm">
          {c.name}
        </Text>
      </TableTd>
      <TableTd>
        <Text size="sm" fw={highlight ? 500 : undefined}>
          {c.freePlan}
        </Text>
      </TableTd>
      <TableTd>
        <Text size="sm" fw={highlight ? 500 : undefined}>
          {c.paidPricing}
        </Text>
      </TableTd>
      <TableTd>
        <Text size="sm" fw={highlight ? 500 : undefined}>
          {c.bookingFees}
        </Text>
      </TableTd>
    </TableTr>
  );

  return (
    <TableScrollContainer minWidth={760}>
      <Table verticalSpacing="sm" horizontalSpacing="md" withTableBorder>
        <TableThead>
          <TableTr>
            <TableTh w="18%">Tool</TableTh>
            <TableTh w="24%">Free plan</TableTh>
            <TableTh w="30%">Paid team pricing</TableTh>
            <TableTh w="28%">Fees on bookings or payments</TableTh>
          </TableTr>
        </TableThead>
        <TableTbody>
          {renderRow(teamlypro, true)}
          {rows.map((c) => renderRow(c))}
        </TableTbody>
      </Table>
    </TableScrollContainer>
  );
}

export default CompetitorTable;
