import { ChangeDetectorRef, Component, DOCUMENT, inject, signal } from '@angular/core';
import { SupabaseService } from '../../core/services/supabase';

export interface Carousel {
  id: number,
  created_at: string
  Name: string,
  Description: string,
  Image: string,
  position?: string | null
}

@Component({
  selector: 'app-carousel',
  imports: [],
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
})
export class CarouselComponent {

  carousel = signal<Carousel[]>([]);
  currentSlide = signal(0);
  private autoPlay?: ReturnType<typeof setInterval>;
  isLoading= signal(true)

  constructor(private supaBaseService: SupabaseService) {}
  async ngOnInit() {
    try {
      const data = await this.supaBaseService.getWork("Carousel");
      this.carousel.set(data);
      if (data.length > 0) {
        this.startAutoPlay();
      }
    } catch (error) {
      console.error('Error loading carousel:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  nextSlide() {
  const length = this.carousel().length;

  if (length === 0) return;

  this.currentSlide.update(current =>
    (current + 1) % length
  );
}
  previousSlide() {
  const length = this.carousel().length;

  if (length === 0) return;

  this.currentSlide.update(current =>
    (current - 1 + length) % length
  );
}

    private startAutoPlay() {

  if (this.autoPlay) {
    clearInterval(this.autoPlay);
  }

  this.autoPlay = setInterval(() => {
    this.nextSlide();
  }, 10000);
}

 goToSlide(index: number) {
    this.currentSlide.set(index);
  }

  ngOnDestroy() {
    if (this.autoPlay) {
      clearInterval(this.autoPlay);
    }
  }

    private document = inject(DOCUMENT);

    get assetsPath(): string {
      return this.document.querySelector('base')?.getAttribute('href') ?? '/';
    }

  }
    