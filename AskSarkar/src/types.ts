export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id?: string;
  userId: string;
  messages: Message[];
  createdAt: string;
}

export interface Scheme {
  id: string;
  title: string;
  description: string;
  eligibility: string[];
  benefits: string[];
  applyUrl: string;
  category: string;
}

export interface DocumentGuide {
  id: string;
  title: string;
  description: string;
  steps: string[];
  requiredDocs: string[];
}
