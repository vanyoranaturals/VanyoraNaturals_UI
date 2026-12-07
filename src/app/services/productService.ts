import { Injectable } from '@angular/core';
import { ProductsInfo } from '../models/products';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  getProductsInfo(): ProductsInfo[] {
    return [
      {
        id: 1,
        name: 'Natural Millets',
        tagline: 'Wholesome Ancient Grains',
        description:
          'Unpolished, naturally grown millets rich in dietary fiber, plant protein, and essential minerals for balanced everyday meals.',
        price: 12,
        discount: 10,
        stock: true,
        highlights: ['100% Natural', 'High Fiber', 'Gluten-Free'],
        imageURL: 'assets/products/millets.png',
        imges: ['assets/products/millets.png', 'assets/products/groups.png'],
      },
      {
        id: 2,
        name: 'Moringa Tea Dip',
        tagline: 'Pure Herbal Infusion',
        description:
          'Convenient, caffeine-free herbal tea dips crafted from shade-dried moringa leaves for a soothing, antioxidant-rich brew.',
        highlights: ['Caffeine-Free', 'Rich in Antioxidants', 'Easy Brew'],
        price: 12,
        discount: 10,
        stock: true,
        imageURL: 'assets/products/tea-dip.png',
      },
      {
        id: 3,
        name: 'Moringa Powder',
        tagline: 'Daily Green Superfood',
        description:
          'Finely milled, 100% pure moringa leaf powder packed with vitamins, iron, and plant nutrients to boost daily vitality.',
        highlights: ['Shade-Dried', 'No Preservatives', 'Nutrient-Dense'],
        price: 12,
        discount: 10,
        stock: true,
        imageURL: 'assets/products/moringa-powder.png',
      },
      {
        id: 4,
        name: 'Moringa Noodles',
        tagline: 'Smart & Tasty Nutrition',
        description:
          'Delicious, wholesome noodles infused with natural moringa goodness—made for quick, guilt-free family meals.',
        highlights: ['No Maida', 'Plant-Infused', 'Quick Cook'],
        price: 12,
        discount: 10,
        stock: true,
        imageURL: 'assets/products/noodles.png',
      },
      {
        id: 5,
        name: 'Natural Chips',
        tagline: 'Crispy Guilt-Free Snacking',
        description:
          'Light, crunchy snacks crafted with wholesome natural grains and herbs for healthy anytime munching.',
        highlights: ['Baked Crunch', 'Zero Artificial Flavors'],
        price: 12,
        discount: 10,
        stock: true,
        imageURL: 'assets/products/chips.png',
      },
    ];
  }
}
