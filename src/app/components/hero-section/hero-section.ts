import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface HeroSlide {
  src: string;
  credit?: { author: string; url: string };
}

const SLIDE_DURATION_MS = 6000;

@Component({
  selector: 'app-hero-section',
  imports: [RouterLink],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection {
  // Credited photos are CC BY-SA 4.0: keep the attribution visible wherever they are shown.
  protected readonly slides: HeroSlide[] = [
    { src: '/images/hero-bg-2.JPG' },
    {
      src: '/images/hero-lagos-crew.jpg',
      credit: { author: 'Femoismail', url: 'https://commons.wikimedia.org/wiki/File:Wikipedia_walkout_004.jpg' },
    },
    {
      src: '/images/hero-lagos-truck.jpg',
      credit: { author: 'Sho photography', url: 'https://commons.wikimedia.org/wiki/File:LAWMA_at_work_in_Ojota,_Lagos.jpg' },
    },
    {
      src: '/images/hero-lagos-sweep.jpg',
      credit: { author: 'Femoismail', url: 'https://commons.wikimedia.org/wiki/File:Wikipedia_walkout_005.jpg' },
    },
  ];

  protected readonly current = signal(0);
  protected readonly playing = signal(false);
  protected readonly credit = computed(() => this.slides[this.current()].credit);

  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    // Browser only, so prerendering never starts a timer
    afterNextRender(() => {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.play();
      }
    });
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected goTo(index: number): void {
    this.current.set(index);
    if (this.playing()) {
      this.play();
    }
  }

  protected togglePlaying(): void {
    if (this.playing()) {
      clearInterval(this.timer);
      this.playing.set(false);
    } else {
      this.play();
    }
  }

  private play(): void {
    clearInterval(this.timer);
    this.playing.set(true);
    this.timer = setInterval(
      () => this.current.update((i) => (i + 1) % this.slides.length),
      SLIDE_DURATION_MS,
    );
  }
}
