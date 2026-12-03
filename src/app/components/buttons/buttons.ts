import { Component, computed, input } from '@angular/core';

type buttons = "primary" | "secondary"

@Component({
  selector: 'app-buttons',
  imports: [],
  templateUrl: './buttons.html',
  styleUrl: './buttons.scss',
})




export class ButtonsComponent {
  buttonType = input.required<buttons>()
  link = input.required<string>()
  text= input.required<string>()

  buttonClasses = computed(() => {

    const variants = {
      primary: 'bg-secondary text-white hover:bg-secondary-inverse',
      secondary: 'border border-primary text-primary hover:bg-primary-inverse',
    };

    return variants[this.buttonType()];

  });

  
  onClick() {
    console.log('clicked')  
  }
 
}
