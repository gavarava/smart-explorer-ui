import { Injectable } from '@angular/core';
import { signal, computed } from '@angular/core';

// Angular Concept: Service with Signal-based state management for reactive updates
export interface AppState {
  count: number;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class StateService {
  // Angular Concept: Using signals for reactive state management
  private countSignal = signal(0);
  private messageSignal = signal('Welcome to Smart Explorer UI');

  // Angular Concept: Computed values based on signals for derived state
  count = this.countSignal.asReadonly();
  message = this.messageSignal.asReadonly();
  doubledCount = computed(() => this.countSignal() * 2);

  incrementCount(): void {
    this.countSignal.update((value) => value + 1);
  }

  resetCount(): void {
    this.countSignal.set(0);
  }

  updateMessage(message: string): void {
    this.messageSignal.set(message);
  }
}

