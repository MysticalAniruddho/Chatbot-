
export interface ChatBotDesign {
  name: string;
  purpose: string;
  audience: string;
  domain: 'open' | 'closed';
  techStack: {
    framework: string;
    nlu: string;
    backend: string;
    database: string;
  };
  features: string[];
  safetyMeasures: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export type NodeType = 'nlu' | 'dm' | 'rg' | 'api' | 'db' | 'user' | 'channel';

export interface ArchitectureNode {
  id: string;
  label: string;
  description: string;
  type: NodeType;
  x: number;
  y: number;
  tasks: string[];
}

export interface ArchitectureEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
}
