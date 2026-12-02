import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-request-guide',
  imports: [RouterLink],
  templateUrl: './request-guide.html',
  styleUrl: './request-guide.css',
})
export class RequestGuide {
  // Mirrors the fields on the booking form
  protected readonly items = [
    { title: 'Your name', desc: 'So the operator knows who to ask for.' },
    { title: 'The service you need', desc: 'Residential, commercial, dumpster, recycling, construction or bulk.' },
    { title: 'A phone number or email', desc: 'Used to confirm the request with you.' },
    { title: 'Your preferred date', desc: 'Choose the day you would like the collection.' },
  ];
}
