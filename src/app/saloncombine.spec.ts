import { TestBed } from '@angular/core/testing';

import { Saloncombine } from './saloncombine';

describe('Saloncombine', () => {
  let service: Saloncombine;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Saloncombine);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
