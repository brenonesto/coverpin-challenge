export type LeadStatus = "New" | "Qualified" | "Converted";

export interface Lead {
  id: number;
  name: string;
  company: string;
  email: string;
  source: string;
  score: number;
  status: LeadStatus;
}

export const LEAD_STATUSES: LeadStatus[] = ["New", "Qualified", "Converted"];

export type OpportunityStage =
  | "Qualification"
  | "Proposal"
  | "Closed Won"
  | "Closed Lost";

export interface Opportunity {
  id: number;
  name: string;
  stage: OpportunityStage;
  amount?: number;
  accountName: string;
}

export const OPPORTUNITY_STAGES: OpportunityStage[] = [
  "Qualification",
  "Proposal",
  "Closed Won",
  "Closed Lost",
];
