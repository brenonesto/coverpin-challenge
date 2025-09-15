import { ArrowDownWideNarrow, ArrowUpWideNarrow } from "lucide-react";
import { useId, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { useLocalStorage } from "@/lib/useLocalStorage";
import type { Lead } from "@/types";

type Props = {
  leads: Lead[];
  onSelect: (lead: Lead) => void;
};

export function LeadsTable({ leads, onSelect }: Props) {
  const [query, setQuery] = useLocalStorage<string>("leads_query", "");
  const [status, setStatus] = useLocalStorage<string>("leads_status", "All");
  const [sortDesc, setSortDesc] = useLocalStorage<boolean>(
    "leads_sort_desc",
    true
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let items = leads.filter((l) =>
      q
        ? l.name.toLowerCase().includes(q) ||
          l.company.toLowerCase().includes(q)
        : true
    );
    items = items.filter((l) =>
      status === "All" ? true : l.status === status
    );
    items = items
      .slice()
      .sort((a, b) => (sortDesc ? b.score - a.score : a.score - b.score));
    return items;
  }, [leads, query, status, sortDesc]);

  const searchId = useId();
  const statusId = useId();

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="space-y-1">
          <Label htmlFor={searchId}>Search</Label>
          <Input
            id={searchId}
            placeholder="Name or company"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor={statusId}>Status</Label>
          <Select
            id={statusId}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>All</option>
            <option>New</option>
            <option>Qualified</option>
            <option>Converted</option>
          </Select>
        </div>
        <div className="space-y-1">
          <Label>Sort</Label>
          <div className="flex gap-2">
            <Button
              variant={sortDesc ? "default" : "outline"}
              onClick={() => setSortDesc(!sortDesc)}
            >
              {sortDesc ? <ArrowDownWideNarrow /> : <ArrowUpWideNarrow />}
              {sortDesc ? "Score desc" : "Score asc"}
            </Button>
          </div>
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <THead>
            <TR>
              <TH className="text-center">ID</TH>
              <TH className="text-center">Name</TH>
              <TH className="text-center">Company</TH>
              <TH className="hidden md:table-cell text-center">Email</TH>
              <TH className="hidden sm:table-cell text-center">Source</TH>
              <TH className="w-[80px] text-center">Score</TH>
              <TH className="w-[110px] text-center">Status</TH>
            </TR>
          </THead>
          <TBody>
            {filtered.length === 0 ? (
              <TR>
                <TD
                  colSpan={7}
                  className="py-10 text-center text-muted-foreground"
                >
                  No leads found
                </TD>
              </TR>
            ) : (
              filtered.map((lead) => (
                <TR
                  key={lead.id}
                  className="cursor-pointer"
                  onClick={() => onSelect(lead)}
                >
                  <TD>{lead.id}</TD>
                  <TD>{lead.name}</TD>
                  <TD>{lead.company}</TD>
                  <TD className="hidden md:table-cell truncate max-w-[220px]">
                    {lead.email}
                  </TD>
                  <TD className="hidden sm:table-cell">{lead.source}</TD>
                  <TD className="text-center">{lead.score}</TD>
                  <TD>
                    <span className="inline-flex rounded-md border px-2 py-1 text-xs">
                      {lead.status}
                    </span>
                  </TD>
                </TR>
              ))
            )}
          </TBody>
        </Table>
      </div>
      <div className="text-xs text-muted-foreground">
        Showing {filtered.length} of {leads.length}
      </div>
    </div>
  );
}
