import { TestBed } from '@angular/core/testing';

import { Andon } from './andon.service';

describe('Andon', () => {
  let service: Andon;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Andon);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
