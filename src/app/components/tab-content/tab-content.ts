import { Component, Input } from '@angular/core';
import { CarouselTabs } from '../carousel-tabs/carousel-tabs';

@Component({
  selector: 'app-tab-content',
  imports: [CarouselTabs],
  templateUrl: './tab-content.html',
  styleUrl: './tab-content.scss',
})
export class TabContentComponent {
  @Input() option:   "UX_design_development" | "Animation" | "Illustration" | "Graphic Design" = "UX_design_development"
}
