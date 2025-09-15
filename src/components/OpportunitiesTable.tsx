import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import type { Opportunity } from "@/types";

type Props = {
  items: Opportunity[];
};

export function OpportunitiesTable({ items }: Props) {
  if (items.length === 0) {
    return (
      <div className="text-sm text-muted-foreground">No opportunities yet.</div>
    );
  }
  return (
    <div className="rounded-md border">
      <Table>
        <THead>
          <TR>
            <TH className="w-[80px] text-center">ID</TH>
            <TH className="text-center">Name</TH>
            <TH className="text-center">Account</TH>
            <TH className="text-center">Stage</TH>
            <TH className="text-center">Amount</TH>
          </TR>
        </THead>
        <TBody>
          {items.map((op) => (
            <TR key={op.id}>
              <TD>{op.id}</TD>
              <TD>{op.name}</TD>
              <TD>{op.accountName}</TD>
              <TD>{op.stage}</TD>
              <TD className="text-center">
                {op.amount ? `$${op.amount.toLocaleString()}` : "—"}
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>
    </div>
  );
}
