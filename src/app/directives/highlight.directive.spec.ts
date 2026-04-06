import { TestBed } from '@angular/core/testing';
import { HighlightDirective } from './highlight.directive';
import { Component, DebugElement } from '@angular/core';
import { ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

@Component({
  standalone: true,
  imports: [HighlightDirective],
  template: `<div appHighlight>Highlighted text</div>`,
})
class TestComponent {}

describe('HighlightDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let dirElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    dirElement = fixture.debugElement.query(By.directive(HighlightDirective));
  });

  it('should create an instance', () => {
    expect(dirElement).toBeTruthy();
  });

  it('should highlight element on mouse enter', () => {
    dirElement.nativeElement.dispatchEvent(new Event('mouseenter'));
    expect(dirElement.nativeElement.style.backgroundColor).toBe('yellow');
  });

  it('should remove highlight on mouse leave', () => {
    dirElement.nativeElement.dispatchEvent(new Event('mouseleave'));
    expect(dirElement.nativeElement.style.backgroundColor).toBe('transparent');
  });
});

