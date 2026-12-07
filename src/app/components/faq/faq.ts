import { Component, OnInit } from '@angular/core';

export interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  standalone: false,
  templateUrl: './faq.html',
  styleUrl: './faq.css', 
})
export class Faq implements OnInit {
  faqItems: FaqItem[] = [];
  activeIndex: number | null = 0;

  ngOnInit(): void {
    this.faqItems = [
      {
        question: 'What is Vanyora Naturals?',
        answer: 'Vanyora Naturals is a company that specializes in natural products.',
      },
      {
        question: 'What is the difference between natural products and synthetic products?',
        answer: 'Natural products are made from natural ingredients, while synthetic products are made from artificial ingredients.',
      },
    ];
  }

  toggleFaq(index: number): void {
    this.activeIndex = this.activeIndex === index ? null : index;
  }
}