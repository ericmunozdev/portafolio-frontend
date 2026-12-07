import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, tap } from 'rxjs';
import type { iCV } from '@app/core/domain/cv.model';
import { CVRepository } from '@app/core/ports/cv.repository';

interface CVState {
  cv: iCV | null;
  error: string | null;
  isLoading: boolean;
}

const INITIAL_STATE: CVState = { cv: null, error: null, isLoading: true };

@Injectable({ providedIn: 'root' })
export class CVService {
  private readonly repository = inject(CVRepository);

  private readonly state = toSignal(
    this.repository.getCV().pipe(
      map((cv): CVState => ({ cv, error: null, isLoading: false })),
      tap({
        error: (error: unknown) =>
          console.error('[CV] Error al obtener la información del currículum', error),
      }),
      catchError(() =>
        of<CVState>({
          cv: null,
          error: 'Ha ocurrido un error al obtener la información.',
          isLoading: false,
        }),
      ),
      startWith(INITIAL_STATE),
    ),
    { requireSync: true },
  );

  readonly cv = computed(() => this.state().cv);
  readonly error = computed(() => this.state().error);
  readonly isLoading = computed(() => this.state().isLoading);
}
