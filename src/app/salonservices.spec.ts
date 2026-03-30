import { TestBed } from '@angular/core/testing';

import { Salonservices } from './salonservices';

describe('Salonservices', () => {
  let service: Salonservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Salonservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
