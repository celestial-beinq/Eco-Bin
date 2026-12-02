import { Component } from '@angular/core';
import { HeroSection } from '../../components/hero-section/hero-section';
import { QuickBookingComponent } from '../../components/quick-booking/quick-booking';
import { SolutionsSection } from '../../components/solutions-section/solutions-section';
import { UserStories } from '../../components/user-stories/user-stories';
import { CtaBanner } from '../../components/cta-banner/cta-banner';

@Component({
  selector: 'app-home',
  imports: [HeroSection, QuickBookingComponent, SolutionsSection, UserStories, CtaBanner],
  template: `
    <app-hero-section />
    <app-quick-booking />
    <app-solutions-section />
    <app-user-stories />
    <app-cta-banner />
  `,
})
export class HomeComponent {}
