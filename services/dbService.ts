
import { Project, KnowledgeItem, ChatMessage, StorylineSection } from '../types';
import { MOCK_PROJECTS, DUMMY_KNOWLEDGE_BASE } from '../constants';

class DBService {
  private projects: Project[] = [...MOCK_PROJECTS];
  private knowledge: KnowledgeItem[] = [...DUMMY_KNOWLEDGE_BASE];
  private chats: Record<string, ChatMessage[]> = {};
  private storylines: Record<string, StorylineSection[]> = {};

  getProjects(): Promise<Project[]> {
    return Promise.resolve([...this.projects]);
  }

  getProject(id: string): Promise<Project | undefined> {
    return Promise.resolve(this.projects.find(p => p.id === id));
  }

  createProject(project: Omit<Project, 'id' | 'lastUpdated' | 'status'>): Promise<Project> {
    const newProject: Project = {
      ...project,
      id: Math.random().toString(36).substr(2, 9),
      lastUpdated: new Date().toISOString().split('T')[0],
      status: 'Not Started' as any
    };
    this.projects.push(newProject);
    return Promise.resolve(newProject);
  }

  getKnowledge(projectId: string): Promise<KnowledgeItem[]> {
    // In real app, filter by project context
    return Promise.resolve(this.knowledge);
  }

  getChatHistory(moduleId: string): Promise<ChatMessage[]> {
    return Promise.resolve(this.chats[moduleId] || []);
  }

  saveChatMessage(moduleId: string, message: ChatMessage): Promise<void> {
    if (!this.chats[moduleId]) this.chats[moduleId] = [];
    this.chats[moduleId].push(message);
    return Promise.resolve();
  }
}

export const dbService = new DBService();
