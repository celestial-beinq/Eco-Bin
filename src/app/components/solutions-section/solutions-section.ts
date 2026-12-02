import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-solutions-section',
  templateUrl: './solutions-section.html',
  styleUrl: './solutions-section.css',
})
export class SolutionsSection {
  protected readonly solutions = [
    {
      title: 'Report Waste Problems',
      desc: 'Residents report waste problems using their location.',
      image: '/images/hero-bg-2.JPG',
      alt: 'Hand dropping a plastic bottle into a blue recycling bin',
      stat: '24/7',
      statLabel: 'Full service support',
    },
    {
      title: 'Scheduled Collection',
      desc: 'Homes and businesses book the collection they need.',
      image: '/images/about-truck.jpg',
      alt: 'Collection worker riding on a green waste truck',
      stat: '5k+',
      statLabel: 'Pickups completed',
    },
    {
      title: 'Recycling and Recovery',
      desc: 'Sorted materials go to recycling instead of disposal.',
      image: '/images/about-recycling.jpg',
      alt: 'Plastic bottle going into a recycling bin beside a green shrub',
      stat: '100%',
      statLabel: 'Responsible disposal',
    },
    {
      title: 'Collection Tracking',
      desc: 'Follow each collection and see service updates.',
      image: '/images/about-truck.jpg',
      alt: 'Collection worker riding on a green waste truck',
      stat: '10+',
      statLabel: 'Years of service',
    },
  ];

  protected readonly selected = signal(1);
  protected readonly current = computed(() => this.solutions[this.selected()]);
}
