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
      category: 'For Homes',
      title: 'Same-day Residential Hauling',
      checklist: [
        'Furniture, mattresses, appliances',
        'Garage, attic & basement cleanouts',
        'Estate & downsizing cleanouts',
        'Yard debris & shed contents'
      ],
      linkText: 'Residential services'
    },
    {
      image: '/images/service-commercial.jpg',
      category: 'For Businesses',
      title: 'Commercial Cleanouts',
      checklist: [
        'Office, retail & warehouse cleanouts',
        'E-waste & furniture removal',
        'After-hours & weekend service',
        'COI & Net-30 billing available'
      ],
      linkText: 'Commercial services'
    },
    {
      image: '/images/service-construction.jpg',
      category: 'For Job Sites',
      title: 'Construction Hauling',
      checklist: [
        'Drywall, lumber, flooring & tile',
        'Post-renovation debris removal',
        'Roofing tear-off & site cleanups',
        'Recurring contractor accounts'
      ],
      linkText: 'Construction services'
    }
  ];
}
