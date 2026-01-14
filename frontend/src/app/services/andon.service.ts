import { Injectable } from '@angular/core';
import { AndonEvent } from '../models/andon-event.model';
import { Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environments';
import { BehaviorSubject } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class AndonService {
  private changesSubject = new Subject<void>();
  changes$ = this.changesSubject.asObservable();

  private api = `${environment.apiUrl}/events`;

  constructor(private http: HttpClient) {}

  async getAll(): Promise<AndonEvent[]> {
    return (await this.http.get<AndonEvent[]>(this.api).toPromise()) ?? [];
  }

  async add(item: AndonEvent): Promise<void> {
    await this.http.post(this.api, item).toPromise();
    this.changesSubject.next();
  }

  async update(item: AndonEvent): Promise<void> {
    await this.http.put(`${this.api}/${item.id}`, item).toPromise();
    this.changesSubject.next();
  }

  async delete(id: number): Promise<void> {
    await this.http.delete(`${this.api}/${id}`).toPromise();
    this.changesSubject.next();
  }

  private selectedEventSubject = new BehaviorSubject<AndonEvent | null>(null);
  selectedEvent$ = this.selectedEventSubject.asObservable();
 
  selectEvent(event: AndonEvent) {
    this.selectedEventSubject.next(event);
  }

  clearSelection() {
    this.selectedEventSubject.next(null);
  }
}
