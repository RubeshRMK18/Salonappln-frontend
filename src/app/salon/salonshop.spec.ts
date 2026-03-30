import { TestBed } from '@angular/core/testing';

import { Salonshop } from './salonshop';

describe('Salonshop', () => {
  let service: Salonshop;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Salonshop);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
