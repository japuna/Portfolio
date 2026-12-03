import { Component, input, output } from '@angular/core';
import { ImageInfo, WorkOption } from '../../core/models/tab';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-pop-up',
  imports: [],
  templateUrl: './pop-up.html',
  styleUrl: './pop-up.scss',
})
export class PopUp {
  option = input<WorkOption>('UX_design_development')
  infoImage = input<ImageInfo | undefined>(undefined)
  isOpen= input<boolean>(false)

  constructor(private sanitizer: DomSanitizer) {}

  // Notifies the parent that the user wants to close the pop-up.
  close = output<void>()

  get videoUrl(): SafeResourceUrl | null {
    const video = this.infoImage()?.Video;

    if (!video) {
      return null;
    }

    const separator = video.includes('?') ? '&' : '?';

    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `${video}${separator}autoplay=1&mute=1`
    );
  }
}

