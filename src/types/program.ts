export interface Program {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  location: string;
  goal: number;
  raised: number;
  beneficiaries: number;
  image: string;
  volunteers: number;
  timeline: { date: string; event: string }[];
  gallery: string[];
  impact: { label: string; value: string }[];
}
