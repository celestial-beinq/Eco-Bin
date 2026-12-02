import { Component } from '@angular/core';
import { AboutSection } from '../../components/about-section/about-section';
import { ContactOptions } from '../../components/contact-options/contact-options';
import { CtaBanner } from '../../components/cta-banner/cta-banner';
import { FaqsSection } from '../../components/faqs-section/faqs-section';
import { HaulingSection } from '../../components/hauling-section/hauling-section';
import { HeroSection } from '../../components/hero-section/hero-section';
import { HowItWorksSection } from '../../components/how-it-works-section/how-it-works-section';
import { QuickBookingComponent } from '../../components/quick-booking/quick-booking';
import { RecyclingSection } from '../../components/recycling-section/recycling-section';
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
    HaulingSection,
    RecyclingSection,
    UserStories,
    ContactOptions,
    FaqsSection,
    CtaBanner,
  ],
  template: `
    <app-hero-section />
    <app-quick-booking />
    <app-about-section />
    <app-solutions-section />
    <app-services-section />
    <app-how-it-works-section />
    <app-request-guide />
    <app-hauling-section />
    <app-recycling-section />
    <app-user-stories />
    <app-contact-options />
    <app-faqs-section />
    <app-cta-banner />
  `,
})
export class HomeComponent {}
