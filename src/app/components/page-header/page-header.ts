import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  template: `
    <header class="page-header">
      <div class="container">
        <h1 class="page-title">{{ title() }}</h1>
        <p class="page-intro">{{ intro() }}</p>
      </div>
    </header>
  `,
  styleUrl: './page-header.css',
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly intro = input.required<string>();
}
