import { HttpClient } from '@angular/common/http';
import {
  EnvironmentProviders,
  Injectable,
  inject,
  isDevMode,
  provideAppInitializer,
} from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';

export type CVDataSource = 'json' | 'api';

export interface AppConfig {
  dataSource: CVDataSource;
  apiUrl: string;
}

export const DEFAULT_APP_CONFIG: AppConfig = { dataSource: 'json', apiUrl: '' };

@Injectable({ providedIn: 'root' })
export class RuntimeConfig {
  value: AppConfig = { ...DEFAULT_APP_CONFIG };
  error: unknown = null;
}

/**
 * Valida y normaliza el contenido de `config.json`.
 * Lanza un error si la fuente de datos no es válida o si falta la URL de la API.
 */
export function parseAppConfig(loaded: Partial<AppConfig>): AppConfig {
  const { dataSource } = loaded;

  if (dataSource !== 'json' && dataSource !== 'api') {
    throw new Error(
      `dataSource inválido en config.json: ${JSON.stringify(dataSource)}. Valores permitidos: "json" o "api".`,
    );
  }

  const apiUrl = typeof loaded.apiUrl === 'string' ? loaded.apiUrl.trim() : '';

  if (dataSource === 'api' && !apiUrl) {
    throw new Error('apiUrl es obligatoria cuando dataSource es "api".');
  }

  return { dataSource, apiUrl };
}

export function provideRuntimeConfig(): EnvironmentProviders {
  return provideAppInitializer(async () => {
    const http = inject(HttpClient);
    const config = inject(RuntimeConfig);

    try {
      // El query evita que el navegador reutilice un config.json anterior.
      const loaded = await firstValueFrom(
        http.get<Partial<AppConfig>>(`config.json?v=${Date.now()}`).pipe(timeout(5000)),
      );

      config.value = parseAppConfig(loaded);
      config.error = null;

      if (isDevMode()) {
        console.info('[CV] Configuración resuelta:', config.value);
      }
    } catch (error) {
      // Sin configuración válida no se elige un origen por defecto: el error se propaga a la vista.
      config.error = error ?? new Error('Error desconocido al leer config.json');
    }
  });
}
