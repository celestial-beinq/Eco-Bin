import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-section',
  imports: [RouterLink],
  templateUrl: './about-section.html',
  styleUrl: './about-section.css',
})
export class AboutSection {
  stats = [
    { number: '10+', labelTop: 'Years of', labelBottom: 'Service' },
    { number: '5k+', labelTop: 'Pickups', labelBottom: 'Completed' },
    { number: '24/7', labelTop: 'Full Service', labelBottom: 'Support' },
    { number: '100%', labelTop: 'Responsible', labelBottom: 'Disposal' }
  ];
}
