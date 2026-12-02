import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { AboutSection } from '../../components/about-section/about-section';
import { SolutionsSection } from '../../components/solutions-section/solutions-section';
import { UserStories } from '../../components/user-stories/user-stories';
import { CtaBanner } from '../../components/cta-banner/cta-banner';

@Component({
  selector: 'app-about',
  imports: [PageHeader, AboutSection, SolutionsSection, UserStories, CtaBanner],
  template: `
    <app-page-header
      title="About EcoBin"
      intro="One coordinated system for cleaner, healthier and more sustainable communities across Lagos."
    />
    <app-about-section />
    <app-solutions-section />
    <app-user-stories />
    <app-cta-banner />
  `,
})
export class AboutComponent {}
