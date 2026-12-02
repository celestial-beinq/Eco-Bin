import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-how-it-works-section',
  imports: [RouterLink],
  templateUrl: './how-it-works-section.html',
  styleUrl: './how-it-works-section.css',
})
export class HowItWorksSection {
  howItWorksSteps = [
    {
      step: '01',
      icon: 'report',
      title: 'Register',
      desc: 'Residents and businesses register to access organised waste management services within their communities.'
    },
    {
      step: '02',
      icon: 'collection',
      title: 'Request a Collection',
      desc: 'Submit a collection request, share your location and select the service you need.'
    },
    {
      step: '03',
      icon: 'recovery',
      title: 'Collection and Recovery',
      desc: 'Your request is assigned to an appropriate collection operator. Waste is collected and directed to suitable disposal or recycling channels.'
    },
    {
      step: '04',
      icon: 'impact',
      title: 'Track Your Collection',
      desc: 'Monitor collection progress, view service updates and stay informed about your waste management activities.'
    }
  ];
}
