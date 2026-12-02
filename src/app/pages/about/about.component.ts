import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { AboutSection } from '../../components/about-section/about-section';
import { HaulingSection } from '../../components/hauling-section/hauling-section';

@Component({
  selector: 'app-about',
  imports: [PageHeader, AboutSection, HaulingSection],
  template: `
    <app-page-header
      title="About EcoBin"
      intro="One coordinated system for cleaner, healthier and more sustainable communities across Lagos."
    />
    <app-about-section />
    <app-hauling-section />
  `,
})
export class AboutComponent {}
