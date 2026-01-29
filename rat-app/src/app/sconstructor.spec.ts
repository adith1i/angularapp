import { TestBed } from '@angular/core/testing';

import { Sconstructor } from './sconstructor';

describe('Sconstructor', () => {
  let service: Sconstructor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Sconstructor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
