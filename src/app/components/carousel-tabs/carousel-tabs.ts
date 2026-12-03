import { Component, computed, DestroyRef, effect, inject, input, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SupabaseService } from '../../core/services/supabase';
import { ImageInfo, WorkOption } from '../../core/models/tab';
import { PopUp } from '../pop-up/pop-up';

// Must match Tailwind's `md` breakpoint used in the template.
const DESKTOP_QUERY = '(min-width: 768px)';
const DESKTOP_SLIDES = 5;
const MOBILE_SLIDES = 2;

@Component({
  selector: 'app-carousel-tabs',
  imports: [PopUp],
  templateUrl: './carousel-tabs.html',
  styleUrl: './carousel-tabs.scss',
})
export class CarouselTabs {
  option = input<WorkOption>('UX_design_development');
  isLoading = signal(true);
  images = signal<ImageInfo[]>([]);
  currentSlide = signal(0);
  currentImage = signal<ImageInfo | undefined>(undefined)
  currentPopUp= signal<boolean>(false)

  // Exposed to the template as CSS variables so the slide width follows these constants.
  readonly desktopSlides = DESKTOP_SLIDES;
  readonly mobileSlides = MOBILE_SLIDES;

  private isDesktop = signal(false);

  // How many slides are visible at once.
  visibleSlides = computed(() => (this.isDesktop() ? DESKTOP_SLIDES : MOBILE_SLIDES));

  // Last valid start index, so the carousel never shows empty space at the end.
  maxSlide = computed(() => Math.max(0, this.images().length - this.visibleSlides()));

  // One indicator per possible start position.
  indicators = computed(() => Array.from({ length: this.maxSlide() + 1 }, (_, i) => i));

  // Each slide is (100 / visibleSlides)% wide, so move by that amount per step.
  translate = computed(() => `translateX(-${(this.currentSlide() * 100) / this.visibleSlides()}%)`);

  // Used to ignore stale responses when the user switches tabs quickly.
  private lastRequest = 0;

  constructor(private supaBaseService: SupabaseService) {
    // Runs when the component is created and every time `option` changes (tab click).
    effect(() => {
      this.loadImages(this.option());
    });

    // Keep the current slide valid when the screen size or the number of images changes.
    effect(() => {
      const max = this.maxSlide();
      if (this.currentSlide() > max) this.currentSlide.set(max);
    });

    // matchMedia only exists in the browser (not during SSR).
    if (isPlatformBrowser(inject(PLATFORM_ID))) {
      const media = window.matchMedia(DESKTOP_QUERY);
      this.isDesktop.set(media.matches);
      const onChange = (e: MediaQueryListEvent) => this.isDesktop.set(e.matches);
      media.addEventListener('change', onChange);
      inject(DestroyRef).onDestroy(() => media.removeEventListener('change', onChange));
    }
  }

  nextSlide() {
    this.currentSlide.update(current => (current >= this.maxSlide() ? 0 : current + 1));
  }

  previousSlide() {
    this.currentSlide.update(current => (current <= 0 ? this.maxSlide() : current - 1));
  }

  goToSlide(index: number) {
    this.currentSlide.set(index);
  }

  private async loadImages(option: WorkOption) {
    const requestId = ++this.lastRequest;
    this.isLoading.set(true);

    try {
      const data = await this.supaBaseService.getWork(option);
      if (requestId !== this.lastRequest) return;
      this.images.set(data);
      this.currentSlide.set(0);
    } catch (error) {
      if (requestId !== this.lastRequest) return;
      console.error('Error loading carousel:', error);
      this.images.set([]);
    } finally {
      if (requestId === this.lastRequest) this.isLoading.set(false);
    }
  }

  openPopUp(image:ImageInfo) {
    this.currentImage.set(image)
    this.currentPopUp.set(true)
  }

  closePopUp() {
    this.currentPopUp.set(false)
  }
}
