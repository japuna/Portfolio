import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor(){
    this.supabase = createClient(
      environment.supabaseUrl,
      environment.supabaseKey
    );
  }


  // Per-table cache: each table is fetched from Supabase only once per session.
  // The Promise is stored, so simultaneous requests for the same table share a single query.
  private cache = new Map<string, Promise<any[]>>();

  getWork(work: string): Promise<any[]> {
    const cached = this.cache.get(work);
    if (cached) return cached;

    const request = this.fetchWork(work).catch(error => {
      // On failure, remove it from the cache so it can be retried.
      this.cache.delete(work);
      throw error;
    });
    this.cache.set(work, request);
    return request;
  }

  private async fetchWork(work: string): Promise<any[]> {
    const { data, error } = await this.supabase
    .from(work)
    .select('*')
    // Without an explicit order Postgres returns rows in no guaranteed order.
    .order('id', { ascending: true })

    if (error) {
      throw error;
    }

    if(work ==="Works") return data ?? []
    
    const folder = this.actualFolder(work)
    return (data ?? []).map(project => ({
    ...project,
    Image: this.getImageUrl(project.Image, folder)
  }));
  }

  getImageUrl(fileName: string, folder: string): string {

    const { data } = this.supabase.storage
      .from(folder)
      .getPublicUrl(fileName);

    return data.publicUrl;
  }

  actualFolder(work:string):string {
    switch(work){
      case 'UX_design_development':
       return "Development"
      break

      case 'Carousel':
        return "carousel_images"
      break

      default:
        return work
      break  
    }
    
  }
}