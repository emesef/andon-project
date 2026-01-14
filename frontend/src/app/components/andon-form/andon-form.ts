import {
  Component,
  Output,
  EventEmitter,
  signal,
  computed,
  OnInit,
  OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

import { AndonService } from '../../services/andon.service';
import { AndonEvent } from '../../models/andon-event.model';

@Component({
  selector: 'app-andon-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './andon-form.html',
  styleUrls: ['./andon-form.css']
})
export class AndonFormComponent implements OnInit, OnDestroy {

  @Output() onAdd = new EventEmitter<void>();
  private sub?: Subscription;

  productionLines = [
    'E74 – BGE',
    'E81 – Electromechanic',
    'E71 – EPC',
    'E44 – Valves',
    'S86 – Rail Service'
  ];

  private emptyEvent(): AndonEvent {
    return {
      id: 0,
      productionLine: '',
      title: '',
      description: '',
      type: 'Quality',
      priority: 'Medium',
      timestamp: new Date().toISOString(),
      status: 'new',
      color: 'red',
      history: []
    };
  }

  newEvent = signal<AndonEvent>(this.emptyEvent());

  color = computed(() => {
    switch (this.newEvent().status) {
      case 'new': return 'red';
      case 'investigating': return 'yellow';
      case 'resolved': return 'green';
    }
    return 'red';
  });

  constructor(private andonService: AndonService) {}

  ngOnInit(): void {
    this.sub = this.andonService.selectedEvent$.subscribe((event) => {
      if (event) {
        this.newEvent.set({ ...event });
      } else {
        this.newEvent.set(this.emptyEvent());
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  update<K extends keyof AndonEvent>(key: K, value: AndonEvent[K]) {
    this.newEvent.update(ev => ({ ...ev, [key]: value }));
  }

  async save() {
    const ev = this.newEvent();

    if (!ev.title.trim() || !ev.productionLine.trim()) {
      alert('Please fill out the required fields.');
      return;
    }

    const eventToSave: AndonEvent = {
      ...ev,
      timestamp: ev.id ? ev.timestamp : new Date().toISOString(),
      color: this.color(),
    };

    if (ev.id && ev.id !== 0) {
      await this.andonService.update(eventToSave);
    } else {

      await this.andonService.add(eventToSave);
      this.onAdd.emit();
    }

    this.andonService.clearSelection();

  }

  resetForm() {
    this.andonService.clearSelection();
  }
}