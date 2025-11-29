export enum Page {
  HOME = 'HOME',
  SQLI = 'SQLI',
  CMDI = 'CMDI'
}

export interface LogEntry {
  timestamp: string;
  type: 'INFO' | 'ERROR' | 'SUCCESS' | 'QUERY' | 'SHELL';
  message: string;
  details?: string;
}

export interface User {
  id: number;
  username: string;
  role: 'admin' | 'user';
  data: string;
}

export interface SimulationResult {
  success: boolean;
  output: string;
  logs: LogEntry[];
  data?: any;
}
