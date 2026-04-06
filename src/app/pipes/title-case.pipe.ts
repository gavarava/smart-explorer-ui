import { Pipe, PipeTransform } from '@angular/core';

// Angular Concept: Custom pipe for text transformation
@Pipe({
  name: 'titleCase',
  standalone: true,
})
export class TitleCasePipe implements PipeTransform {
  /**
   * Transforms text to title case
   * Example: 'hello world' -> 'Hello World'
   */
  transform(value: string): string {
    if (!value) return value;
    return value
      .toLowerCase()
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}

