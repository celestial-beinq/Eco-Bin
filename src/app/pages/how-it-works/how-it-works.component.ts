import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { HowItWorksSection } from '../../components/how-it-works-section/how-it-works-section';
import { SolutionsSection } from '../../components/solutions-section/solutions-section';
import { FaqsSection } from '../../components/faqs-section/faqs-section';

@Component({
  selector: 'app-how-it-works',
  imports: [PageHeader, HowItWorksSection, SolutionsSection, FaqsSection],
  template: `
    <app-page-header
      title="How It Works"
      intro="From registration to tracking, see how a collection moves through the platform."
    />
    <app-how-it-works-section />
    <app-solutions-section />
    <app-faqs-section />
  `,
})
export class HowItWorksComponent {}
