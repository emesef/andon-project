import { Pipe, PipeTransform } from '@angular/core';
import { AndonEvent } from '../models/andon-event.model';

@Pipe({
  name: 'titleFilter',
  standalone: true
})
export class TitleFilterPipe implements PipeTransform {

  transform(list: AndonEvent[], query: string): number {
    if (!list) return 0;

    const q = (query || '').trim().toLowerCase();
    if (!q) return list.length;

    return list.filter(e =>
      e.title.toLowerCase().includes(q)
    ).length;
  }
}
