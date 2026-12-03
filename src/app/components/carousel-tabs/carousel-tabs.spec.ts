import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarouselTabs } from './carousel-tabs';

describe('CarouselTabs', () => {
  let component: CarouselTabs;
  let fixture: ComponentFixture<CarouselTabs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselTabs],
    }).compileComponents();

    fixture = TestBed.createComponent(CarouselTabs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
