import { Component } from '@angular/core';
import { CarouselComponent } from '../components/carousel/carousel';
import { HeaderMobileComponent } from '../components/header-mobile/header-mobile';
import { ButtonsComponent } from '../components/buttons/buttons';
import { TitleComponent } from '../components/title/title';
import { TabsComponent } from '../components/tabs/tabs';
import { Category } from '../core/models/tab';
import { Footer } from '../components/footer/footer';

@Component({
  selector: 'app-home',
  imports: [CarouselComponent, HeaderMobileComponent, ButtonsComponent, TitleComponent, TabsComponent, Footer],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
}
