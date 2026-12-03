import { Component, computed, input } from '@angular/core';

type color = "primary" | "secondary" | "inverse_secondary" | "inverse_primary"

@Component({
  selector: 'app-title',
  imports: [],
  templateUrl: './title.html',
  styleUrl: './title.scss',
})
export class TitleComponent {

  text = input.required<string>()
  color = input.required<color>()

  title () {
    return this.text() + "Title"
  }

  ChooseColor = computed(() => {

    const variants = {
      primary: 'bg-primary',
      secondary: 'bg-secondary',
      inverse_secondary: 'bg-primary-inverse', 
      inverse_primary: 'bg-secondary-inverse'
    }

    return variants[this.color()];

  });
}
