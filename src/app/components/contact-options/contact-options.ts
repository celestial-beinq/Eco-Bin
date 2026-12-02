import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact-options',
  imports: [RouterLink],
  templateUrl: './contact-options.html',
  styleUrl: './contact-options.css',
})
export class ContactOptions {
  protected readonly options = [
    {
      title: 'Report a waste problem',
      desc: 'Create a resident account to report problems in your area.',
      link: '/sign-up',
      action: 'Create an account',
    },
    {
      title: 'Arrange business collections',
      desc: 'Register your business to set up scheduled collections.',
      link: '/sign-up',
      action: 'Register your business',
    },
    {
      title: 'Recycle your materials',
      desc: 'See what you can recycle and how to prepare it for pickup.',
      link: '/recycling',
      action: 'View the recycling guide',
    },
  ];
}
