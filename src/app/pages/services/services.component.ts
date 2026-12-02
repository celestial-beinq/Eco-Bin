import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { ServicesSection } from '../../components/services-section/services-section';
import { HaulingSection } from '../../components/hauling-section/hauling-section';

@Component({
  selector: 'app-services',
  imports: [PageHeader, ServicesSection, HaulingSection],
  template: `
    <app-page-header
      title="Our Services"
      intro="Collection, hauling and recycling for homes, businesses and job sites."
    />
    <app-services-section />
    <app-hauling-section />
  `,
})
export class ServicesComponent {}
