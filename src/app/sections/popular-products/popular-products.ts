import { Component } from '@angular/core';
import {Carousel} from 'primeng/carousel';
import {PrimeTemplate} from 'primeng/api';

@Component({
  selector: 'app-popular-products',
  imports: [
    Carousel,
    PrimeTemplate
  ],
  templateUrl: './popular-products.html',
  styleUrl: './popular-products.scss'
})
export class PopularProducts {
  products = [
    { name: 'Nike Dunk Low', price: '£109.95', img: 'assets/low.jpg' },
    { name: 'Air Jordan 1 Low', price: '£69.95', img: 'assets/jordan-low.png' },
    { name: 'Nike Air Max', price: '£184.95', img: 'assets/nike-air-max.jpg' }
  ];

}
