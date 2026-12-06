import { TestBed } from '@angular/core/testing';
import { Subject, throwError } from 'rxjs';
import type { iCV } from '../domain/cv.model';
import { CVRepository } from '../ports/cv.repository';
import { CVInMemoryRepository } from '../../../testing/cv-in-memory.repository';
import { CV_FIXTURE } from '../../../testing/fixtures/cv.fixture';
import { CVService } from './cv.service';

describe('CVService', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('expone el CV del repositorio en memoria sin HttpClient', () => {
    TestBed.configureTestingModule({
      providers: [
        CVService,
        { provide: CVRepository, useValue: new CVInMemoryRepository(CV_FIXTURE) },
      ],
    });

    const service = TestBed.inject(CVService);

    expect(service.cv()).toEqual(CV_FIXTURE);
    expect(service.isLoading()).toBe(false);
    expect(service.error()).toBeNull();
  });

  it('mantiene isLoading hasta que el repositorio emite', () => {
    const cv$ = new Subject<iCV>();
    TestBed.configureTestingModule({
      providers: [CVService, { provide: CVRepository, useValue: { getCV: () => cv$ } }],
    });

    const service = TestBed.inject(CVService);

    expect(service.cv()).toBeNull();
    expect(service.isLoading()).toBe(true);
    expect(service.error()).toBeNull();

    cv$.next(CV_FIXTURE);

    expect(service.cv()).toEqual(CV_FIXTURE);
    expect(service.isLoading()).toBe(false);
    expect(service.error()).toBeNull();
  });

  it('registra el error y termina la carga si el repositorio falla', () => {
    TestBed.configureTestingModule({
      providers: [
        CVService,
        { provide: CVRepository, useValue: { getCV: () => throwError(() => new Error('boom')) } },
      ],
    });

    const service = TestBed.inject(CVService);

    expect(service.cv()).toBeNull();
    expect(service.isLoading()).toBe(false);
    expect(service.error()).toBe('No se pudo cargar el CV');
  });
});
