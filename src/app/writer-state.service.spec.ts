import { TestBed } from '@angular/core/testing';

import { WriterState } from './writer-state.service';

describe('WriterState', () => {
  let service: WriterState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WriterState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
