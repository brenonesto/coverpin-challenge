import "./App.css";
import { useState } from "react";
import { LeadDetail } from "@/components/LeadDetail";
import { LeadsTable } from "@/components/LeadsTable";
import { OpportunitiesTable } from "@/components/OpportunitiesTable";
import useLeads from "@/hooks/useLeads";
import { flakyDelay } from "@/lib/utils";
import type { Lead, Opportunity } from "@/types";

function App() {
  const { leads, setLeads, loading, error, reload } = useLeads();
  const [selected, setSelected] = useState<Lead | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);

  function onSelectLead(lead: Lead) {
    setSelected(lead);
    setPanelOpen(true);
  }

  async function saveLead(updated: Lead) {
    // optimistic update
    let rolledBack = false;
    setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
    try {
      await flakyDelay(450, 0.25);
    } catch {
      rolledBack = true;
      setLeads((prev) =>
        prev.map((l) => (l.id === updated.id ? (selected as Lead) : l))
      );
      throw new Error("Save failed");
    } finally {
      if (!rolledBack) {
        // keep state as-is
      }
    }
  }

  async function convertToOpportunity(op: Opportunity) {
    // optimistic add
    setOpportunities((prev) => [op, ...prev]);
    const prevLeads = leads;
    setLeads((prev) =>
      prev.map((l) =>
        selected && l.id === selected.id ? { ...l, status: "Converted" } : l
      )
    );
    try {
      await flakyDelay(400, 0.25);
    } catch {
      // rollback
      setOpportunities((prev) => prev.filter((x) => x.id !== op.id));
      setLeads(prevLeads);
      throw new Error("Conversion failed");
    }
  }

  return (
    <div className="mx-auto max-w-6xl p-4 space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Mini Seller Console
        </h1>
        <p className="text-sm text-muted-foreground">
          Triage leads and convert them into opportunities.
        </p>
      </div>
      <section className="space-y-3">
        <h2 className="text-lg font-medium">Leads</h2>
        {loading ? (
          <div className="rounded-md border p-6 text-sm text-muted-foreground">
            Loading leads…
          </div>
        ) : error ? (
          <div className="space-y-2">
            <div className="rounded-md border p-6 text-sm text-destructive">
              Failed to load leads.
            </div>
            <button
              type="button"
              className="text-sm underline"
              onClick={reload}
            >
              Try again
            </button>
          </div>
        ) : leads.length === 0 ? (
          <div className="rounded-md border p-6 text-sm text-muted-foreground">
            No leads available.
          </div>
        ) : (
          <LeadsTable leads={leads} onSelect={onSelectLead} />
        )}
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-medium">Opportunities</h2>
        <OpportunitiesTable items={opportunities} />
      </section>
      <LeadDetail
        lead={selected}
        open={panelOpen}
        onOpenChange={setPanelOpen}
        onSaveLead={saveLead}
        onConvert={convertToOpportunity}
      />
    </div>
  );
}

export default App;
