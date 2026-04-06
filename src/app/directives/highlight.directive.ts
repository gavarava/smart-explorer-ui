import { Directive, ElementRef, HostListener } from '@angular/core';

// Angular Concept: Custom directive for DOM manipulation
@Directive({
  selector: '[appHighlight]',
  standalone: true,
})
export class HighlightDirective {
  constructor(private el: ElementRef) {
    this.setHighlight('yellow');
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.setHighlight('yellow');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.setHighlight('transparent');
  }

  private setHighlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }
}

