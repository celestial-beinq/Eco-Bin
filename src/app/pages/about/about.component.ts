import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../components/page-header/page-header';
import { HaulingSection } from '../../components/hauling-section/hauling-section';

@Component({
  selector: 'app-about',
  imports: [RouterLink, PageHeader, HaulingSection],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  protected readonly stats = [
    { value: '2+', label: 'Years of service' },
    { value: '3k+', label: 'Pickups completed' },
    { value: '24/7', label: 'Support' },
    { value: '100%', label: 'Responsible disposal' },
  ];

  protected readonly roles = [
    { name: 'Residents', text: 'Report waste problems and request collections.', icon: 'home' },
    { name: 'Businesses', text: 'Book scheduled collections for daily waste.', icon: 'shop' },
    { name: 'Operators', text: 'Receive jobs and manage routes in one place.', icon: 'truck' },
    { name: 'Recyclers', text: 'Recover materials that would be thrown away.', icon: 'cycle' },
  ];
}
