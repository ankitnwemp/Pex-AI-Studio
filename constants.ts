
import { KnowledgeItem, Project, ProjectStatus, User } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Laurent Demeur',
  email: 'bobbitt.bill.bcg.com',
  role: 'Owner',
  avatar: 'https://picsum.photos/seed/laurent/100/100'
};

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    client: '7-Eleven',
    title: '7-Eleven ERP Transformation',
    tags: ['ERP', 'Retail', 'Digital Transformation'],
    dueDate: '2025-11-11',
    lastUpdated: '2023-11-11',
    status: ProjectStatus.IN_PROGRESS,
    members: [CURRENT_USER],
    proposalContext: 'Large scale ERP modernization for 7-Eleven USA.'
  }
];

export const DUMMY_KNOWLEDGE_BASE: KnowledgeItem[] = [
  { id: 'k1', title: 'Contextual Overview Strategy', module: 'Methods & Tools', proposalSection: 'Hypothesis & Strategy' },
  { id: 'k2', title: 'EDGE BCG Digital Benchmarks', module: 'Benchmarks', proposalSection: 'Project Approach' },
  { id: 'k3', title: 'Retail ERP Case Study 2023', module: 'Past Proposal', proposalSection: 'All Sections' },
  { id: 'k4', title: 'WCTF Credentials Pack', module: 'Credentials', proposalSection: 'Why BCG & Value' },
  { id: 'k5', title: 'Industry Primer: US Convenience Stores', module: 'Industry Primer', proposalSection: 'Client Context' },
  { id: 'k6', title: 'Expert Profile: Digital Supply Chain', module: 'Experts', proposalSection: 'Team & Experience' },
  { id: 'k7', title: 'Client Reference: Starbucks Transformation', module: 'Client References', proposalSection: 'Credentials' }
];

export const SYSTEM_PROMPTS = {
  RESEARCH: `You are PEx AI, a senior BCG proposal assistant. Generate a comprehensive client intelligence report for the project based on these 7 categories: 
1. Contextual Overview 
2. Industry and Competitors 
3. Financial Information 
4. Company Portfolio & Offerings 
5. Client Executive Profiles & Background 
6. Latest News & Publications 
7. Company/Client Priorities. 
Format as Markdown.`,
  STORYLINE: `Generate a proposal storyline with clear sections, beats, and argumentation for a consulting project. Focus on strategic alignment and client value.`
};
