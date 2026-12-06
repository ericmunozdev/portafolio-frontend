import { TestBed } from '@angular/core/testing';
import { Subject, throwError } from 'rxjs';
import type { iCV } from '../domain/cv.model';
import { CVRepository } from '../ports/cv.repository';
import { CVInMemoryRepository } from '../../../testing/cv-in-memory.repository';
import { CV_FIXTURE } from '../../../testing/fixtures/cv.fixture';
import { CVService } from './cv.service';

describe('CVService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
  });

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

  it('registra el error, termina la carga y expone un mensaje genérico', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    TestBed.configureTestingModule({
      providers: [
        CVService,
        { provide: CVRepository, useValue: { getCV: () => throwError(() => new Error('boom')) } },
      ],
    });

    const service = TestBed.inject(CVService);

    expect(service.cv()).toBeNull();
    expect(service.isLoading()).toBe(false);
    expect(service.error()).toBe('Ha ocurrido un error al obtener la información.');
    expect(errorSpy).toHaveBeenCalledWith(
      '[CV] Error al obtener la información del currículum',
      expect.any(Error),
    );
  });
});
