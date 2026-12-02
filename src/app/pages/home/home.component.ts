import { Component } from '@angular/core';
import { HeroSection } from '../../components/hero-section/hero-section';
import { QuickBookingComponent } from '../../components/quick-booking/quick-booking';
import { AboutSection } from '../../components/about-section/about-section';
import { SolutionsSection } from '../../components/solutions-section/solutions-section';
import { HowItWorksSection } from '../../components/how-it-works-section/how-it-works-section';
import { ServicesSection } from '../../components/services-section/services-section';
import { HaulingSection } from '../../components/hauling-section/hauling-section';
import { UserStories } from '../../components/user-stories/user-stories';
import { FaqsSection } from '../../components/faqs-section/faqs-section';
import { CtaBanner } from '../../components/cta-banner/cta-banner';

@Component({
  selector: 'app-home',
  imports: [
    HeroSection,
    QuickBookingComponent,
    AboutSection,
    SolutionsSection,
    HowItWorksSection,
    ServicesSection,
    HaulingSection,
    UserStories,
    FaqsSection,
    CtaBanner,
  ],
  template: `
    <app-hero-section />
    <app-quick-booking />
    <app-about-section />
    <app-solutions-section />
    <app-how-it-works-section />
    <app-services-section />
    <app-hauling-section />
    <app-user-stories />
    <app-faqs-section />
    <app-cta-banner />
  `,
})
export class HomeComponent {}
