import { Component, OnInit } from '@angular/core';
import { ProductsInfo } from '../../models/products';
import { ProductService } from '../../services/productService';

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

  constructor(private productService: ProductService) {}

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
    this.productsInfo = this.productService.getProductsInfo();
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