import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { AboutSection } from '../../components/about-section/about-section';
import { UserStories } from '../../components/user-stories/user-stories';

@Component({
  selector: 'app-about',
  imports: [
    PageHeader,
    AboutSection,
    UserStories,
  ],
  template: `
    <app-page-header
      title="About EcoBin"
      intro="One coordinated system for cleaner, healthier and more sustainable communities across Lagos."
    />
    <app-about-section />
    <app-user-stories />
  `,
})
export class AboutComponent {}
