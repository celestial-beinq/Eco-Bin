import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type FaqCategory = 'All' | 'Residents' | 'Businesses' | 'Operations';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faqs-section',
  imports: [RouterLink],
  templateUrl: './faqs-section.html',
  styleUrl: './faqs-section.css',
})
export class FaqsSection {
  readonly categories: readonly FaqCategory[] = [
    'All',
    'Residents',
    'Businesses',
    'Operations',
  ];

  readonly faqs: readonly FaqItem[] = [
    {
      id: 'resident-reporting',
      category: 'Residents',
      question: 'How do residents report waste issues or request a pickup?',
      answer:
        'Use the quick booking bar or sign in to submit your location, choose a service type, and pick a preferred date. You can also report overflowing bins or illegal dumping so local teams can respond faster.',
    },
    {
      id: 'item-prep',
      category: 'Residents',
      question: 'Do I need to move bulky items outside before collection?',
      answer:
        'No. For scheduled residential and bulk pickups, our assigned collection crew handles retrieval and loading from your compound, garage, or designated pickup point—just ensure clear access during your slot.',
    },
    {
      id: 'business-collections',
      category: 'Businesses',
      question: 'How can businesses arrange recurring waste collections?',
      answer:
        'Offices, retail stores, restaurants, and estates can arrange one-off cleanouts or recurring weekly pickups, select appropriate container capacities, and coordinate collections across locations from one account.',
    },
    {
      id: 'accepted-waste',
      category: 'Businesses',
      question: 'What types of waste and properties do you support?',
      answer:
        'We handle residential, commercial, and job-site waste—including household refuse, recyclables, furniture, appliances, yard debris, and non-hazardous construction materials.',
    },
    {
      id: 'tracking-dispatch',
      category: 'Operations',
      question: 'How do location-based dispatch and collection tracking work?',
      answer:
        'Every request captures location details and routes the job to an assigned operator. Customers and LGA administrators can monitor collection progress and status updates from dispatch through completion.',
    },
    {
      id: 'pricing-recovery',
      category: 'Operations',
      question: 'How is pricing calculated, and where does collected waste go?',
      answer:
        'Pricing is transparent and upfront based on service type, waste volume, and collection frequency, with disposal included. Collected waste is routed to proper disposal or recycling channels for material recovery.',
    },
  ];

  readonly activeCategory = signal<FaqCategory>('All');
  readonly openFaqId = signal<string | null>(this.faqs[0].id);

  readonly filteredFaqs = computed(() => {
    const category = this.activeCategory();
    if (category === 'All') {
      return this.faqs;
    }
    return this.faqs.filter((faq) => faq.category === category);
  });

  readonly categoryCounts = computed(() => {
    const counts: Record<FaqCategory, number> = {
      All: this.faqs.length,
      Residents: 0,
      Businesses: 0,
      Operations: 0,
    };

    for (const faq of this.faqs) {
      counts[faq.category] += 1;
    }
    return counts;
  });

  selectCategory(category: FaqCategory): void {
    this.activeCategory.set(category);
    const matching = this.filteredFaqs();
    const currentOpen = this.openFaqId();
    if (matching.length > 0 && !matching.some((faq) => faq.id === currentOpen)) {
      this.openFaqId.set(matching[0].id);
    }
  }

  toggleFaq(id: string): void {
    this.openFaqId.update((current) => (current === id ? null : id));
  }

  formatIndex(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
