
export interface AndonEventHistory {
  previous: string | null;
  new: string;
  date: string;
}

export interface AndonEvent {
  id: number;
  productionLine: string;
  title: string;
  description: string;
  type: 'Quality' | 'Machine' | 'Material';
  priority: 'High' | 'Medium' | 'Low';
  status: 'new' | 'investigating' | 'resolved';
  color: string;
  timestamp: string;
  history?: AndonEventHistory[];
}
