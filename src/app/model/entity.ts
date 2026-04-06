/**
 * Entity interface for type-safe data models
 * Angular Concept: Using TypeScript interfaces for type safety
 */
export interface Entity {
  id: string;
  name: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

