/**
 * Context/State models for application state management
 * Angular Concept: Using TypeScript interfaces for context and state modeling
 */

export interface AppContext {
  theme: 'light' | 'dark';
  language: string;
  user?: UserContext;
}

export interface UserContext {
  id: string;
  name: string;
  email: string;
  role: string;
}

