
export enum Category {
  WRITING = 'Writing',
  CODING = 'Coding',
  BUSINESS = 'Business',
  CREATIVE = 'Creative',
  PRODUCTIVITY = 'Productivity',
  MARKETING = 'Marketing'
}

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  content: string;
  category: Category;
  tags: string[];
  likes: number;
}

export interface HistoryItem {
  id: string;
  input: string;
  output: string;
  timestamp: number;
}
