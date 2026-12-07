import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { CVRepository } from '@app/core/ports/cv.repository';
import { CVApiRepository } from './cv-api.repository';
import { CVJsonRepository } from './cv-json.repository';
import { provideCVRepository } from './cv.provider';
import { RuntimeConfig, type CVDataSource } from './runtime-config';

describe('provideCVRepository', () => {
  afterEach(() => TestBed.resetTestingModule());

  function configure(dataSource: CVDataSource = 'json'): RuntimeConfig {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideCVRepository()],
    });

    const config = TestBed.inject(RuntimeConfig);
    config.value = { dataSource, apiUrl: 'https://api.test' };
    config.error = null;

    return config;
  }

  it('resuelve el adaptador JSON', () => {
    configure('json');

    expect(TestBed.inject(CVRepository)).toBeInstanceOf(CVJsonRepository);
  });

  it('resuelve el adaptador API', () => {
    configure('api');

    expect(TestBed.inject(CVRepository)).toBeInstanceOf(CVApiRepository);
  });

  it('propaga el error de configuración al obtener el CV', async () => {
    const config = configure();
    config.error = new Error('config.json inválido');

    const repository = TestBed.inject(CVRepository);

    await expect(firstValueFrom(repository.getCV())).rejects.toThrow('config.json inválido');
  });
});
