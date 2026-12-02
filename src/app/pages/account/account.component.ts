import { afterNextRender, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PageHeader } from '../../components/page-header/page-header';
import { AuthService, Profile } from '../../shared/auth';

@Component({
  selector: 'app-account',
  imports: [PageHeader],
  template: `
    <app-page-header title="Your account" intro="The details on your EcoBin account." />
    <section class="container account">
      @if (profile(); as p) {
        <dl>
          @if (p.businessName) {
            <dt>Business</dt>
            <dd>{{ p.businessName }} ({{ p.businessCategory }})</dd>
          }
          <dt>{{ p.role === 'business' ? 'Contact person' : 'Name' }}</dt>
          <dd>{{ p.fullName }}</dd>
          <dt>Email</dt>
          <dd>{{ p.email }}</dd>
          <dt>Phone</dt>
          <dd>{{ p.phone }}</dd>
          <dt>LGA or district</dt>
          <dd>{{ p.lga }}</dd>
          @if (p.address) {
            <dt>Address</dt>
            <dd>{{ p.address }}</dd>
          }
        </dl>
      }
      <p role="status">{{ message() }}</p>
      <button type="button" class="btn-learn-more-lime" (click)="signOut()">Sign out</button>
    </section>
  `,
  styles: `
    .account {
      padding-block: 3rem;
      color: var(--text-dark);
    }
    dl {
      display: grid;
      grid-template-columns: minmax(7rem, max-content) 1fr;
      gap: 0.75rem 2rem;
      margin-bottom: 2rem;
    }
    dt {
      color: var(--text-dark-muted);
    }
    dd {
      overflow-wrap: anywhere;
    }
    button {
      padding: 10px 18px;
      cursor: pointer;
    }
  `,
})
export class AccountComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly profile = signal<Profile | null>(null);
  protected readonly message = signal('Loading your details...');

  constructor() {
    afterNextRender(async () => {
      const profile = await this.auth.profile();
      this.profile.set(profile);
      this.message.set(profile ? '' : 'We could not load your details. Please refresh the page.');
    });
  }

  protected async signOut(): Promise<void> {
    if (await this.auth.signOut()) {
      await this.router.navigate(['/']);
    } else {
      this.message.set('Could not sign out. Check your connection and try again.');
    }
  }
}
