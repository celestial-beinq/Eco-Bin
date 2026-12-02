import { Component } from '@angular/core';

@Component({
  selector: 'app-faqs-section',
  imports: [],
  templateUrl: './faqs-section.html',
  styleUrl: './faqs-section.css',
})
export class FaqsSection {
  faqs = [
    {
      question: 'What types of junk do you remove?',
      answer: 'We remove almost all non-hazardous residential and commercial items, including furniture, appliances, electronics, yard debris, construction waste, and estate cleanout materials.',
      open: false
    },
    {
      question: 'How does the pickup process work?',
      answer: 'Simply request a pickup online or by phone. We provide an upfront quote, confirm your preferred time slot, and our licensed crew arrives to handle all loading, hauling, and eco-disposal.',
      open: false
    },
    {
      question: 'Do I need to move items outside?',
      answer: 'No! Our full-service crew will retrieve items from inside your home, garage, attic, basement, or backyard so you never have to do any heavy lifting.',
      open: false
    },
    {
      question: 'How is pricing calculated?',
      answer: 'Pricing is primarily based on the volume of space your items take up in our collection trucks or dumpster rentals, with all labor, tax, and responsible disposal fees included.',
      open: false
    },
    {
      question: 'Do you offer same-day pickup?',
      answer: 'Yes! We offer same-day and next-day pickup options across our service areas for residential and commercial urgent cleanouts.',
      open: false
    }
  ];

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
