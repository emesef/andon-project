import { Component, signal } from '@angular/core';
import { AndonBoardComponent } from './components/andon-board/andon-board';
import { AndonFormComponent } from './components/andon-form/andon-form';
import { AndonChartComponent } from './components/andon-chart/andon-chart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AndonFormComponent,
    AndonBoardComponent,
    AndonChartComponent
  ],
  template: `
    <app-andon-form></app-andon-form>
    <app-andon-board></app-andon-board>
    <app-andon-chart></app-andon-chart>
  `,
  styleUrls: ['./app.css']
})
export class App {
  title = signal('andon-project');
}
