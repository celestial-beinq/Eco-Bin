import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { QuickBookingComponent } from '../../components/quick-booking/quick-booking';
import { FaqsSection } from '../../components/faqs-section/faqs-section';

@Component({
  selector: 'app-contact',
  imports: [PageHeader, QuickBookingComponent, FaqsSection],
  template: `
    <app-page-header
      title="Contact Us"
      intro="Tell us what you need collected and when. We will follow up using the contact you provide."
    />
    <app-quick-booking />
    <app-faqs-section />
  `,
})
export class ContactComponent {}
