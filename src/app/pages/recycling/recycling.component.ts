import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { RecyclingSection } from '../../components/recycling-section/recycling-section';

@Component({
  selector: 'app-recycling',
  imports: [PageHeader, RecyclingSection],
  template: `
    <app-page-header
      title="Recycling"
      intro="Waste is a resource. Sort it, request a pickup, and help materials get used again."
    />
    <app-recycling-section />
  `,
})
export class RecyclingComponent {}
