import { Provider, inject, isDevMode } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { CVRepository } from '@app/core/ports/cv.repository';
import { CV_API_URL } from './cv-api-url.token';
import { CVApiRepository } from './cv-api.repository';
import { CVJsonRepository } from './cv-json.repository';
import { RuntimeConfig } from './runtime-config';

export function provideCVRepository(): Provider[] {
  return [
    { provide: CV_API_URL, useFactory: () => inject(RuntimeConfig).value.apiUrl },
    CVApiRepository,
    CVJsonRepository,
    {
      provide: CVRepository,
      useFactory: () => {
        const config = inject(RuntimeConfig);

        if (config.error !== null) {
          return new CVConfigErrorRepository(config.error);
        }

        const repository =
          config.value.dataSource === 'api' ? inject(CVApiRepository) : inject(CVJsonRepository);

        if (isDevMode()) {
          console.info('[CV] Adaptador seleccionado:', repository.constructor.name);
        }

        return repository;
      },
    },
  ];
}

/**
 * Adaptador que solo propaga el error de configuración para que la vista pueda mostrarlo.
 */
class CVConfigErrorRepository extends CVRepository {
  constructor(private readonly error: unknown) {
    super();
  }

  override getCV(): Observable<never> {
    return throwError(() => this.error);
  }
}
