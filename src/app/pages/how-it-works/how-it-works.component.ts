import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { HowItWorksSection } from '../../components/how-it-works-section/how-it-works-section';
import { RequestGuide } from '../../components/request-guide/request-guide';

@Component({
  selector: 'app-how-it-works',
  imports: [PageHeader, HowItWorksSection, RequestGuide],
  template: `
    <app-page-header
      title="How It Works"
      intro="From registration to tracking, see how a collection moves through the platform."
    />
    <app-how-it-works-section />
    <app-request-guide />
  `,
})
export class HowItWorksComponent {}
