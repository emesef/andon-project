import {
  Component,
  OnInit,
  OnDestroy,
  signal,
  computed
} from '@angular/core';

import { CommonModule } from '@angular/common';
import {
  DragDropModule,
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';

import { AndonService } from '../../services/andon.service';
import { AndonEvent } from '../../models/andon-event.model';
import { Subscription } from 'rxjs';

import { TitleFilterPipe } from '../../shared/title-filter-pipe';

@Component({
  selector: 'app-andon-board',
  standalone: true,
  imports: [
    CommonModule,
    DragDropModule,
    TitleFilterPipe
  ],
  templateUrl: './andon-board.html',
  styleUrls: ['./andon-board.css']
})
export class AndonBoardComponent implements OnInit, OnDestroy {

  all = signal<AndonEvent[]>([]);
  query = signal('');
  loading = signal(false);

  private sub?: Subscription;

  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return q
      ? this.all().filter(e => e.title.toLowerCase().includes(q))
      : this.all();
  });

  newEvents = computed(() => this.filtered().filter(e => e.status === 'new'));
  investigationEvents = computed(() => this.filtered().filter(e => e.status === 'investigating'));
  resolvedEvents = computed(() => this.filtered().filter(e => e.status === 'resolved'));

  constructor(private andon: AndonService) {}

  async ngOnInit(): Promise<void> {
    await this.reload();
    this.sub = this.andon.changes$.subscribe(() => this.reload());
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private async reload(): Promise<void> {
    this.loading.set(true);
    const events = await this.andon.getAll();
    this.all.set([...events]);
    this.loading.set(false);
  }

  onQueryChange(ev: Event): void {
    this.query.set((ev.target as HTMLInputElement).value || '');
  }

  async delete(id: number): Promise<void> {
    await this.andon.delete(id);
  }

  trackById = (_: number, item: AndonEvent) => item.id;

  async drop(event: CdkDragDrop<AndonEvent[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      return;
    }

    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );

    const moved = event.container.data[event.currentIndex];

    switch (event.container.id) {
      case 'newList':
        moved.status = 'new';
        moved.color = 'red';
        break;

      case 'investigationList':
        moved.status = 'investigating';
        moved.color = 'yellow';
        break;

      case 'resolvedList':
        moved.status = 'resolved';
        moved.color = 'green';
        break;
    }

    await this.andon.update(moved);
  }

  selectForEdit(item: AndonEvent): void {
    this.andon.selectEvent(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

}