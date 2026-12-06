import { Component, OnInit } from '@angular/core';
import { ProductsInfo } from '../../models/products';

export interface imgesInfo {
  id: number;
  imageURL: string;
  description?: string;
}

@Component({
  selector: 'app-landing-page',
  standalone: false,
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage implements OnInit {
  hereImages: imgesInfo[] = [];
  productsInfo: ProductsInfo[] = [];
  currentIndex: number = 0;

  ngOnInit(): void {
    this.loadHeroImges();
    this.loadProductsInfo();
  }

  loadHeroImges(): void {
    this.hereImages = [
      {
        id: 1,
        imageURL: 'assets/image1.png',
        description: 'First hero image description',
      },
      {
        id: 2,
        imageURL: 'assets/image2.png',
        description: 'Second hero image description',
      },
      {
        id: 3,
        imageURL: 'assets/image3.png',
        description: 'Third hero image description',
      },
      {
        id: 4,
        imageURL: 'assets/image4.png',
        description: 'Fourth hero image description',
      },
      {
        id: 5,
        imageURL: 'assets/image5.png',
        description: 'Fifth hero image description',
      },
    ];
  }

  loadProductsInfo(): void {
    this.productsInfo = [
      {
        id: 1,
        name: 'Natural Millets',
        tagline: 'Wholesome Ancient Grains',
        description:
          'Unpolished, naturally grown millets rich in dietary fiber, plant protein, and essential minerals for balanced everyday meals.',
        highlights: ['100% Natural', 'High Fiber', 'Gluten-Free'],
        imageURL: 'assets/products/millets.png',
      },
      {
        id: 2,
        name: 'Moringa Tea Dip',
        tagline: 'Pure Herbal Infusion',
        description:
          'Convenient, caffeine-free herbal tea dips crafted from shade-dried moringa leaves for a soothing, antioxidant-rich brew.',
        highlights: ['Caffeine-Free', 'Rich in Antioxidants', 'Easy Brew'],
        imageURL: 'assets/products/tea-dip.png',
      },
      {
        id: 3,
        name: 'Moringa Powder',
        tagline: 'Daily Green Superfood',
        description:
          'Finely milled, 100% pure moringa leaf powder packed with vitamins, iron, and plant nutrients to boost daily vitality.',
        highlights: ['Shade-Dried', 'No Preservatives', 'Nutrient-Dense'],
        imageURL: 'assets/products/moringa-powder.png',
      },
      {
        id: 4,
        name: 'Moringa Noodles',
        tagline: 'Smart & Tasty Nutrition',
        description:
          'Delicious, wholesome noodles infused with natural moringa goodness—made for quick, guilt-free family meals.',
        highlights: ['No Maida', 'Plant-Infused', 'Quick Cook'],
        imageURL: 'assets/products/noodles.png',
      },
      {
        id: 5,
        name: 'Natural Chips',
        tagline: 'Crispy Guilt-Free Snacking',
        description:
          'Light, crunchy snacks crafted with wholesome natural grains and herbs for healthy anytime munching.',
        highlights: ['Baked Crunch', 'Zero Artificial Flavors'],
        imageURL: 'assets/products/chips.png',
      },
    ]
  }


  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.hereImages.length;
  }

  prevSlide(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.hereImages.length) % this.hereImages.length;
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
  }
}