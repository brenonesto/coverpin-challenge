import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
} from "@/components/ui/sheet";
import { isValidEmail } from "@/lib/validators";
import type { Lead, LeadStatus, Opportunity } from "@/types";
import { LEAD_STATUSES, OPPORTUNITY_STAGES } from "@/types";

type Props = {
  lead: Lead | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaveLead: (lead: Lead) => Promise<void>;
  onConvert: (opportunity: Opportunity) => Promise<void>;
};

export function LeadDetail({
  lead,
  open,
  onOpenChange,
  onSaveLead,
  onConvert,
}: Props) {
  const [local, setLocal] = React.useState<Lead | null>(lead);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    setLocal(lead);
    setError(null);
  }, [lead]);

  const disabled = !local;

  async function handleSave() {
    if (!local) return;
    if (!isValidEmail(local.email)) {
      setError("Please enter a valid email.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSaveLead(local);
      onOpenChange(false);
    } catch {
      setError("Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleConvert() {
    if (!local) return;
    const opportunity: Opportunity = {
      id: Date.now(),
      name: local.name,
      stage: "Qualification",
      accountName: local.company,
    };
    setSaving(true);
    setError(null);
    try {
      await onConvert(opportunity);
      onOpenChange(false);
    } catch {
      setError("Conversion failed. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const emailId = React.useId();
  const statusId = React.useId();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetHeader>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted-foreground">Lead</div>
            <div className="text-lg font-semibold">{lead?.name ?? "-"}</div>
          </div>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </SheetHeader>
      <SheetContent>
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3">
            <div className="space-y-1">
              <Label htmlFor={emailId}>Email</Label>
              <Input
                id={emailId}
                value={local?.email ?? ""}
                onChange={(e) =>
                  setLocal((prev) =>
                    prev ? { ...prev, email: e.target.value } : prev
                  )
                }
                aria-invalid={local ? !isValidEmail(local.email) : false}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor={statusId}>Status</Label>
              <Select
                id={statusId}
                value={local?.status ?? "New"}
                onChange={(e) =>
                  setLocal((prev) =>
                    prev
                      ? { ...prev, status: e.target.value as LeadStatus }
                      : prev
                  )
                }
              >
                {LEAD_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          {error ? (
            <div className="text-sm text-destructive">{error}</div>
          ) : null}
        </div>
        <div className="pt-4">
          <div className="text-sm font-medium">Convert to Opportunity</div>
          <div className="mt-2 grid grid-cols-1 gap-2">
            <div className="space-y-1">
              <Label>Stage</Label>
              <Select disabled defaultValue="Qualification">
                {OPPORTUNITY_STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </div>
      </SheetContent>
      <SheetFooter>
        <Button
          variant="outline"
          onClick={() => onOpenChange(false)}
          disabled={saving || disabled}
        >
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={saving || disabled}>
          Save
        </Button>
        <Button
          variant="secondary"
          onClick={handleConvert}
          disabled={saving || disabled}
        >
          Convert Lead
        </Button>
      </SheetFooter>
    </Sheet>
  );
}
