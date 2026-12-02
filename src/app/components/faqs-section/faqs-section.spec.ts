import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FaqsSection } from './faqs-section';

describe('FaqsSection', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaqsSection],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders all 6 FAQs with the first item expanded by default', () => {
    const fixture = TestBed.createComponent(FaqsSection);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const triggers = host.querySelectorAll('.faq-trigger');
    expect(triggers.length).toBe(6);
    expect(triggers[0].getAttribute('aria-expanded')).toBe('true');
    expect(triggers[1].getAttribute('aria-expanded')).toBe('false');
  });

  it('toggles FAQ open and closed when clicked', () => {
    const fixture = TestBed.createComponent(FaqsSection);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const triggers = host.querySelectorAll<HTMLButtonElement>('.faq-trigger');

    triggers[1].click();
    fixture.detectChanges();
    expect(triggers[0].getAttribute('aria-expanded')).toBe('false');
    expect(triggers[1].getAttribute('aria-expanded')).toBe('true');

    triggers[1].click();
    fixture.detectChanges();
    expect(triggers[1].getAttribute('aria-expanded')).toBe('false');
  });

  it('filters FAQs by category and opens the first matching item', () => {
    const fixture = TestBed.createComponent(FaqsSection);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const tabs = Array.from(host.querySelectorAll<HTMLButtonElement>('.faqs-filter-btn'));
    const businessesTab = tabs.find((btn) => btn.textContent?.includes('Businesses'));
    expect(businessesTab).toBeTruthy();

    businessesTab!.click();
    fixture.detectChanges();

    const triggers = host.querySelectorAll<HTMLButtonElement>('.faq-trigger');
    expect(triggers.length).toBe(2);
    expect(triggers[0].getAttribute('aria-expanded')).toBe('true');
    expect(triggers[0].textContent).toContain('recurring waste collections');
  });
});
