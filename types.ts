
export enum ProjectStatus {
  NOT_STARTED = 'Not Started',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Editor' | 'Viewer';
  avatar?: string;
}

export interface Project {
  id: string;
  client: string;
  title: string;
  tags: string[];
  dueDate: string;
  lastUpdated: string;
  status: ProjectStatus;
  members: User[];
  proposalContext?: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  module: 'Methods & Tools' | 'Industry Primer' | 'Past Proposal' | 'Credentials' | 'Vignettes' | 'Experts' | 'Benchmarks' | 'Client References';
  proposalSection: string;
  uri?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  author?: string;
}

export interface StorylineSection {
  id: string;
  title: string;
  beats: string[];
  argumentation: string;
}
