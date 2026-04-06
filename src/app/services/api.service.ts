import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

// Angular Concept: Service with providedIn 'root' for singleton pattern
@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient) {}

  /**
   * Generic async/await method for API calls
   * Angular Concept: Using async/await instead of Promises
   */
  async fetchData<T>(url: string): Promise<T> {
    try {
      const response = await this.http.get<T>(url).toPromise();
      if (!response) {
        throw new Error('No response from server');
      }
      return response;
    } catch (error) {
      console.error('Error fetching data:', error);
      throw error;
    }
  }
}

