import {
  Component,
  OnInit,
  OnDestroy,
  signal,
  computed
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { AndonService } from '../../services/andon.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-andon-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './andon-chart.html',
  styleUrls: ['./andon-chart.css']
})
export class AndonChartComponent implements OnInit, OnDestroy {

  private sub?: Subscription;


  all = signal<any[]>([]);


  totalCount = computed(() => this.all().length);


  resolvedCount = computed(() =>
    this.all().filter(e => e.status === 'resolved').length
  );


  unresolvedCount = computed(() =>
    this.totalCount() - this.resolvedCount()
  );


  resolvedPercent = computed(() =>
    this.totalCount() > 0
      ? Math.round((this.resolvedCount() / this.totalCount()) * 100)
      : 0
  );

  constructor(private andonService: AndonService) {}

  async ngOnInit(): Promise<void> {
    await this.reload();

    this.sub = this.andonService.changes$.subscribe(() => this.reload());
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private async reload(): Promise<void> {
    const events = await this.andonService.getAll();
    this.all.set([...events]);
  }
}
