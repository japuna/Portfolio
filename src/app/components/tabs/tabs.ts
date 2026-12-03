import { Component, Input, signal } from '@angular/core';
import { Category } from '../../core/models/tab';
import { SupabaseService } from '../../core/services/supabase';
import { TabContentComponent } from '../tab-content/tab-content';

@Component({
  selector: 'app-tabs',
  imports: [TabContentComponent],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
})
export class TabsComponent {
  constructor(private supaBaseService: SupabaseService) {}
    tabs= signal <Category[]>([])
    isLoading= signal(true)
    activeIndex = signal(0)
    actualOption = signal<"UX_design_development" | "Animation" | "Illustration" | "Graphic Design">("UX_design_development")

    
  async ngOnInit() {
    try {
      const data = await this.supaBaseService.getWork("Works")
      this.tabs.set(data)
    } catch (error) {
      console.error('Error loading carousel:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  changeTab(i:number){
    this.activeIndex.set(i)
    const option = this.tabs()[i].KeyWord
    if(!option) return
    this.actualOption.set(option)
   
  }

  
}
