import { Component, afterNextRender, computed, signal } from '@angular/core';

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
      image: '/images/pickup.png',
      alt: 'Collection worker riding on a green waste truck',
      stat: '3k+',
      statLabel: 'Pickups completed',
    },
    {
      title: 'Recycling and Recovery',
      desc: 'Sorted materials go to recycling instead of disposal.',
      image: '/images/recycle.png',
      alt: 'Plastic bottle going into a recycling bin beside a green shrub',
      stat: '100%',
      statLabel: 'Responsible disposal',
    },
    {
      title: 'Collection Tracking',
      desc: 'Follow each collection and see service updates.',
      image: '/images/collection.png',
      alt: 'Collection worker riding on a green waste truck',
      stat: '2+',
      statLabel: 'Years of service',
    },
  ];

  protected readonly selected = signal(0);
  protected readonly current = computed(() => this.solutions[this.selected()]);

  // Hovering or focusing the panel holds the current item
  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);

  // The progress line's CSS animation sets the pace, so it starts only once the page is interactive
  protected readonly running = signal(false);

  constructor() {
    afterNextRender(() => this.running.set(true));
  }

  protected next(): void {
    this.selected.update((i) => (i + 1) % this.solutions.length);
  }
}
