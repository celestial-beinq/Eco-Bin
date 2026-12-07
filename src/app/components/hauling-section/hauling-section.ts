import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hauling-section',
  imports: [RouterLink],
  templateUrl: './hauling-section.html',
  styleUrl: './hauling-section.css',
})
export class HaulingSection {
  haulingCards = [
    {
      image: '/images/service-residential.jpg',
      category: 'For homes',
      title: 'Same-day Residential Hauling',
      summary: 'Old furniture, appliances and clutter cleared from your home the same day.',
      checklist: ['Furniture, mattresses & appliances', 'Store, garage & compound cleanouts', 'Moving & downsizing cleanouts'],
      linkText: 'Book a pickup',
    },
    {
      image: '/images/service-commercial.jpg',
      category: 'For businesses',
      title: 'Commercial Cleanouts',
      summary: 'Scheduled or one-off clearing for offices, shops, markets and warehouses.',
      checklist: ['Office, retail & warehouse cleanouts', 'E-waste & furniture removal', 'After-hours & weekend service'],
      linkText: 'Get a quote',
    },
    {
      image: '/images/service-construction.jpg',
      category: 'For job sites',
      title: 'Construction Hauling',
      summary: 'Debris removed from building and renovation sites so work keeps moving.',
      checklist: ['Blocks, wood, tiles & roofing', 'Post-renovation debris removal', 'Recurring contractor accounts'],
      linkText: 'Get a quote',
    },
  ];
}
