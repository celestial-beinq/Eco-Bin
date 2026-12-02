import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { AboutSection } from '../../components/about-section/about-section';

@Component({
  selector: 'app-about',
  imports: [PageHeader, AboutSection],
  template: `
    <app-page-header
      title="About EcoBin"
      intro="One coordinated system for cleaner, healthier and more sustainable communities across Lagos."
    />
    <app-about-section />
  `,
})
export class AboutComponent {}
