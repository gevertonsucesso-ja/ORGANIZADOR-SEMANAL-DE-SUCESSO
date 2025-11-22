export type ItemType = 'subject' | 'task' | 'note' | 'reminder' | 'quick-link';

export interface Link {
  id: string;
  type: string;
  url: string;
  name?: string;
}

export interface Item {
  id: string;
  type: ItemType;
  title: string;
  createdAt: string;
  
  // For subject, task, note, reminder
  content?: string;
  subjectId?: string; 
  subjectName?: string;
  dueDate?: string;
  completed?: boolean;
  
  // For subject
  scheduleDays?: string[];
  color?: string;
  time?: string;
  links?: Link[];
  
  // For quick-link
  description?: string;
  url?: string;
  icon?: string;
  quickLinkType?: 'course' | 'site' | 'tv';
}

export interface StoredFile {
  id?: number;
  name: string;
  type: string;
  size: number;
  subjectId: string;
  subjectName: string;
  file: File;
  createdAt: string;
}