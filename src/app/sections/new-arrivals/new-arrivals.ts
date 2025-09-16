import { Component } from '@angular/core';

@Component({
  selector: 'app-new-arrivals',
  imports: [],
  templateUrl: './new-arrivals.html',
  styleUrl: './new-arrivals.scss'
})
export class NewArrivals {
  arrivals = [
    { name: 'Jordan 1 Mid Kids', price: '£64.95', img: 'assets/images/jordan-mid-kids.png' },
    { name: 'Nike Dunk Low Retro', price: '£109.95', img: 'assets/images/dunk-low-retro.png' },
    { name: 'Nike Air Max', price: '£139.95', img: 'assets/images/air-max.png' }
  ];
}
