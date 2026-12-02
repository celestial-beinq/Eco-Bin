import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services-section',
  imports: [RouterLink],
  templateUrl: './services-section.html',
  styleUrl: './services-section.css',
})
export class ServicesSection {
  propertyServices = [
    {
      featured: true,
      icon: 'residential',
      title: 'Residential Pickup',
      desc: 'Weekly garbage and recycling collection for homes. Flexible scheduling, convenient service, always on time.',
      link: '/services',
      fragment: 'hauling'
    },
    {
      featured: false,
      icon: 'commercial',
      title: 'Commercial Waste',
      desc: 'Scheduled collection for offices, retail, and restaurants. Custom frequency, dedicated service, reliable timing.',
      link: '/services',
      fragment: 'hauling'
    },
    {
      featured: false,
      icon: 'dumpster',
      title: 'Dumpster Rental',
      desc: '10 to 30-yard dumpsters for renovations and projects. Quick delivery, flexible terms, competitive pricing.',
      link: '/services',
      fragment: 'hauling'
    },
    {
      featured: false,
      icon: 'recycling',
      title: 'Recycling Services',
      desc: 'Comprehensive recycling programs for homes and businesses. We handle sorting and proper disposal.',
      link: '/recycling',
      fragment: undefined
    },
    {
      featured: false,
      icon: 'construction',
      title: 'Construction Debris',
      desc: 'Specialized handling of construction waste and demolition materials. Licensed and certified disposal.',
      link: '/services',
      fragment: 'hauling'
    },
    {
      featured: false,
      icon: 'bulk',
      title: 'Bulk Item Removal',
      desc: 'One-time pickup for large furniture and appliances. Quick service, reasonable rates, hassle-free.',
      link: '/services',
      fragment: 'hauling'
    }
  ];
}
