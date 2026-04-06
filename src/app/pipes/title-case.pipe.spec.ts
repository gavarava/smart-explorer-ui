import { TestBed } from '@angular/core/testing';
import { TitleCasePipe } from './title-case.pipe';

describe('TitleCasePipe', () => {
  let pipe: TitleCasePipe;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TitleCasePipe],
    });
    pipe = TestBed.inject(TitleCasePipe);
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should transform "hello world" to "Hello World"', () => {
    expect(pipe.transform('hello world')).toBe('Hello World');
  });

  it('should handle single word', () => {
    expect(pipe.transform('hello')).toBe('Hello');
  });

  it('should handle empty string', () => {
    expect(pipe.transform('')).toBe('');
  });

  it('should handle null', () => {
    expect(pipe.transform(null as any)).toBeNull();
  });
});

