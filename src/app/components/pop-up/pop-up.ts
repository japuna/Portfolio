import { Component, input, output } from '@angular/core';
import { ImageInfo, WorkOption } from '../../core/models/tab';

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

  // Notifies the parent that the user wants to close the pop-up.
  close = output<void>()
}
