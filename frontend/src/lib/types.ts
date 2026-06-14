export interface DashboardData {
  total_companies: number;
  qualified: number;
  ready_to_contact: number;
  in_negotiation: number;
  top_opportunities: { id: number; name: string; ranking_score: number; classification: string }[];
  pending_actions: { count_no_followup: number; meetings_this_week: number };
}

export interface Company {
  id: number;
  name: string;
  city: string;
  segment: string;
  status: string;
  fit_score?: number;
  why_now_score?: number;
  classification?: string;
}

export interface CompanyDetail extends Company {
  phone?: string;
  website?: string;
  state?: string;
  analysis?: Analysis;
  evidences?: Evidence[];
  scores?: Scores;
  contacts?: Contact[];
  activities?: Activity[];
  messages?: SDRMessages;
}

export interface Analysis {
  summary: string;
  estimated_size: string;
  complexity: string;
  likely_pains: string[];
  opportunities: string[];
}

export interface Evidence {
  evidence_type: string;
  source: string;
  confidence: number;
}

export interface Scores {
  complexity_score: number;
  pain_score: number;
  digital_score: number;
  financial_score: number;
  urgency_score: number;
  fit_score: number;
  icp_score: number;
  ranking_score: number;
  why_now_score: number;
  classification: string;
}

export interface Contact {
  name: string;
  role: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  decision_maker: boolean;
}

export interface Activity {
  type: string;
  status: string;
  notes?: string;
  created_at: string;
}

export interface SDRMessages {
  whatsapp: string;
  linkedin: string;
  email: string;
}

export interface PipelineData {
  columns: Record<string, Company[]>;
}

export interface FollowUpItem {
  company_id: number;
  company_name: string;
  reason: string;
  days_since_contact: number;
  status: string;
}
