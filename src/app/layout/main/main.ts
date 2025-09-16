import { Component } from '@angular/core';
import {Header} from '../header/header';
import {Hero} from '../../sections/hero/hero';
import {PopularProducts} from '../../sections/popular-products/popular-products';
import {Essentials} from '../../sections/essentials/essentials';
import {Promo} from '../../sections/promo/promo';
import {NewArrivals} from '../../sections/new-arrivals/new-arrivals';
import {Footer} from '../footer/footer';

@Component({
  selector: 'app-main',
  imports: [
    Header,
    Hero,
    PopularProducts,
    Essentials,
    Promo,
    NewArrivals,
    Footer
  ],
  templateUrl: './main.html',
  styleUrl: './main.scss'
})
export class Main {

}
