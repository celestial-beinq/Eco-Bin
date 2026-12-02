import { Component } from '@angular/core';
import { AboutSection } from '../../components/about-section/about-section';
import { ContactOptions } from '../../components/contact-options/contact-options';
import { FaqsSection } from '../../components/faqs-section/faqs-section';
import { HeroSection } from '../../components/hero-section/hero-section';
import { HowItWorksSection } from '../../components/how-it-works-section/how-it-works-section';
import { QuickBookingComponent } from '../../components/quick-booking/quick-booking';
import { RequestGuide } from '../../components/request-guide/request-guide';
import { ServicesSection } from '../../components/services-section/services-section';
import { SolutionsSection } from '../../components/solutions-section/solutions-section';
import { UserStories } from '../../components/user-stories/user-stories';

@Component({
  selector: 'app-home',
  imports: [
    HeroSection,
    QuickBookingComponent,
    AboutSection,
    SolutionsSection,
    ServicesSection,
    HowItWorksSection,
    RequestGuide,
    UserStories,
    ContactOptions,
    FaqsSection,
  ],
  template: `
    <app-hero-section />
    <app-quick-booking />
    <app-about-section />
    <app-solutions-section />
    <app-services-section />
    <app-how-it-works-section />
    <app-user-stories />
    <app-contact-options />
     <app-request-guide />
    <app-faqs-section />
  `,
})
export class HomeComponent {}
