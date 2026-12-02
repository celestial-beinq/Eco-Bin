import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-user-stories',
  templateUrl: './user-stories.html',
  styleUrl: './user-stories.css',
})
export class UserStories {
  // What each kind of user does on the platform. These are not customer quotes.
  protected readonly roles = [
    {
      name: 'Residents',
      detail: 'Homes and streets',
      story: 'Report waste problems, request a collection and follow its progress from start to finish.',
    },
    {
      name: 'Businesses',
      detail: 'Shops, offices and markets',
      story: 'Arrange scheduled collections and keep waste from daily operations under control.',
    },
    {
      name: 'Operators',
      detail: 'Collection crews',
      story: 'Receive assigned jobs, manage them in one place and direct waste to the right channel.',
    },
    {
      name: 'Recyclers',
      detail: 'Material recovery',
      story: 'Connect with the network to recover materials that would otherwise be thrown away.',
    },
  ];

  protected readonly reviews = [
    {
      quote: 'Booked a couch removal at 9am — they were here by noon, took it down two flights of stairs, and left no scuff marks. Flat $149.',
      author: 'Sarah M.',
      role: 'Homeowner, Riverside',
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=640&h=900&fit=crop&crop=face'
    },
    {
      quote: 'We rebuilt our dining room and they hauled out every booth, table, and old fryer the same night. Quiet, fast, professional.',
      author: 'Daniel R.',
      role: 'Restaurant Owner',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=640&h=900&fit=crop&crop=face'
    }
  ];

  private readonly index = signal(0);
  protected readonly review = computed(() => this.reviews[this.index()]);

  protected move(step: number): void {
    this.index.update((i) => (i + step + this.reviews.length) % this.reviews.length);
  }
}
