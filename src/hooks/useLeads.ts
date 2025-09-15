import { useCallback, useEffect, useState } from "react";
import leadsFromJSON from "../data/leads.json";
import { delay } from "../lib/utils";
import type { Lead } from "../types";

export default function useLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await delay(500);
      // simulate occasional load error
      if (Math.random() < 0.05) throw new Error("Random load failure");
      const seeded = (leadsFromJSON as Lead[])
        .slice()
        .sort((a, b) => b.score - a.score);
      setLeads(seeded);
    } catch {
      setError("load_failed");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { leads, setLeads, loading, error, reload: load } as const;
}
