import { parseAppConfig, type AppConfig } from './runtime-config';

describe('parseAppConfig', () => {
  it('acepta la fuente json sin exigir apiUrl', () => {
    expect(parseAppConfig({ dataSource: 'json' })).toEqual({
      dataSource: 'json',
      apiUrl: '',
    });
  });

  it('acepta la fuente api y recorta la url', () => {
    expect(parseAppConfig({ dataSource: 'api', apiUrl: ' https://api.test/cv ' })).toEqual({
      dataSource: 'api',
      apiUrl: 'https://api.test/cv',
    });
  });

  it('rechaza un dataSource desconocido', () => {
    expect(() =>
      parseAppConfig({ dataSource: 'fallback' } as unknown as Partial<AppConfig>),
    ).toThrow(/dataSource inválido/);
  });

  it('rechaza la fuente api sin apiUrl', () => {
    expect(() => parseAppConfig({ dataSource: 'api' })).toThrow(/apiUrl es obligatoria/);
  });
});
