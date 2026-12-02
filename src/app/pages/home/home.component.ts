import { Component } from '@angular/core';
import { HeroSection } from '../../components/hero-section/hero-section';
import { AboutSection } from '../../components/about-section/about-section';
import { SolutionsSection } from '../../components/solutions-section/solutions-section';
import { ServicesSection } from '../../components/services-section/services-section';
import { HowItWorksSection } from '../../components/how-it-works-section/how-it-works-section';
import { CtaBanner } from '../../components/cta-banner/cta-banner';

@Component({
  selector: 'app-home',
  imports: [
    HeroSection,
    AboutSection,
    SolutionsSection,
    ServicesSection,
    HowItWorksSection,
    CtaBanner,
  ],
  template: `
    <app-hero-section />
    <app-about-section />
    <app-solutions-section />
    <app-services-section />
    <app-how-it-works-section />
    <app-cta-banner />
  `,
})
export class HomeComponent {}
