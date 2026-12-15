# Portafolio Frontend

![Angular](badges/angular.svg)
![TypeScript](badges/typescript.svg)
![Tailwind CSS](badges/tailwind.svg)
![Vitest](badges/vitest.svg)
![Node.js](badges/nodejs.svg)

Aplicación SPA desarrollada con **Angular 22** que presenta un currículum profesional de forma dinámica. Usa **componentes standalone**, **signals** y **Tailwind CSS**, y sigue una **arquitectura hexagonal ligera**: el dominio no sabe si los datos vienen de un JSON local o de una API REST, porque el adaptador se elige en tiempo de ejecución desde `public/config.json`.

El objetivo del proyecto es servir como frontend del portafolio personal y, al mismo tiempo, aplicar buenas prácticas de Angular moderno: separación de contenido y presentación, componentes reutilizables, estado reactivo y un contrato de datos fuertemente tipado.

---

## Características

- Renderizado dinámico de todas las secciones del currículum desde un modelo tipado.
- Arquitectura hexagonal: puerto `CVRepository`, adaptadores API y JSON, y servicio de aplicación.
- Fuente de datos seleccionable en runtime sin recompilar (`json` o `api`).
- Sin respaldo automático: cada modo es exclusivo; si falla, la vista muestra el error y el detalle queda en la consola.
- Estado reactivo con `signal`: `cv`, `isLoading` y `error`.
- Componentes standalone independientes por sección, sin `NgModules`.
- Layout de una sola columna con navegación sticky por secciones.
- Habilidades organizadas por categoría y con jerarquía padre/hijo ilimitada.
- Filtrado de habilidades por visibilidad mediante `EnumSkillVisibleDisplay`: `show` muestra todas y `hidden` omite las que tienen `isVisible: false`.
- Formateo recursivo en modo listado o concatenado (`EnumSkillListDisplay`), con nombre corto/completo (`EnumSkillNameDisplay`) y experiencia como título, badge o sin mostrar (`EnumTimeExperienceDisplay`), por ejemplo `C# (.NET 6 | .NET 8 (ASP.NET Core | EF Core))`.
- Contactos con enlaces `tel:`, `mailto:`, `url` y `whatsapp`, ordenados por posición.
- Diseño responsive con Tailwind CSS y carga diferida de la página principal.
- Pruebas unitarias con repositorio en memoria y utilidades puras, sin mockear `HttpClient`.
- Cabeceras de seguridad listas para hosting estático.

---

## Stack tecnológico

| Tecnología         | Uso                                                        |
| ------------------ | ---------------------------------------------------------- |
| Angular 22         | Framework de la SPA                                        |
| TypeScript 6       | Tipado estricto del modelo y los componentes               |
| Tailwind CSS 4     | Estilos utilitarios y diseño responsive                    |
| Angular HttpClient | Implementación de los adaptadores JSON y API               |
| Angular Signals    | Estado reactivo de la aplicación                           |
| RxJS               | Manejo de errores y carga reactiva del CV                  |
| Vitest             | Runner de pruebas configurado mediante `ng test`           |
| Prettier           | Formato consistente y orden de clases Tailwind             |

---

## Arquitectura

```mermaid
flowchart LR
    Config[public/config.json] --> Runtime[RuntimeConfig]
    Runtime --> Provider[provideCVRepository]
    Provider --> Port[CVRepository]
    Port --> Json[CVJsonRepository]
    Port --> Api[CVApiRepository]
    Port --> Service[CVService]
    Service --> Home[HomePage]
    Home --> Nav[Nav]
    Home --> Profile
    Home --> Additional
    Home --> Contact
    Home --> Presentation
    Home --> Experience
    Home --> Project[Project]
    Home --> Learning[Learning]
    Home --> Category
    Home --> Education
```

### Flujo de datos

```text
config.json -> RuntimeConfig (provideAppInitializer, antes del bootstrap)
       |
provideCVRepository (useFactory) elige el adaptador:
   json -> CVJsonRepository
   api  -> CVApiRepository
       |
CVService (signals: cv / isLoading / error; log detallado en consola)
       |
HomePage (effect para el titulo + orden de secciones)
       |- app-nav
       |- app-profile
       |- app-additional
       |- app-contact
       |- app-presentation
       |- app-experience
       |- app-project
       |- app-learning
       |- app-category
       `- app-education
```

La regla de dependencias es unidireccional: `features` y `infrastructure` dependen de `core`, pero `core` no depende de ninguno de los dos. El puerto es una clase abstracta usada como token de inyección.

---

## Estructura del proyecto

```text
portafolio-frontend/
├── public/
│   ├── _headers                    # seguridad + no-cache para config.json
│   ├── config.json                 # fuente de datos en runtime
│   ├── assets/data/cv.json         # no versionado (datos personales)
│   └── assets/images/profile.png   # no versionado (dato personal)
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── domain/cv.model.ts          # iCV e interfaces (sin Angular)
│   │   │   ├── ports/cv.repository.ts      # puerto
│   │   │   └── application/cv.service.ts   # servicio de aplicación
│   │   ├── infrastructure/
│   │   │   ├── cv-api-url.token.ts
│   │   │   ├── cv-api.repository.ts
│   │   │   ├── cv-json.repository.ts
│   │   │   ├── runtime-config.ts
│   │   │   └── cv.provider.ts
│   │   ├── features/cv/
│   │   │   ├── components/                  # componentes por sección (profile, contact, experience, etc.)
│   │   │   ├── shared/                      # componentes compartidos de la feature
│   │   │   │   ├── icon/                    # componente de iconos (registro + resolución por nombre)
│   │   │   │   ├── nav/                     # navegación sticky por secciones
│   │   │   │   └── skill-list/              # renderizado reutilizable de habilidades
│   │   │   └── utils/skill.utils.ts         # filtrado y formateo HTML de skills
│   │   ├── pages/home-page/
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   └── app.ts
│   ├── testing/
│   │   ├── cv-in-memory.repository.ts
│   │   └── fixtures/cv.fixture.ts
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
└── tsconfig.json
```

---

## Configuración de la fuente de datos

`public/config.json` se sirve como archivo estático y se lee antes de arrancar la aplicación:

```json
{
  "dataSource": "json",
  "apiUrl": ""
}
```

| `dataSource` | Adaptador seleccionado | ¿Llama a la API? | Comportamiento |
| ------------ | ---------------------- | ---------------- | -------------- |
| `json`       | `CVJsonRepository`     | No               | Lee `assets/data/cv.json` (valor por defecto). |
| `api`        | `CVApiRepository`      | Sí               | GET a `apiUrl` (URL completa del endpoint); falla si la API no responde o devuelve un formato inesperado. |

`apiUrl` es la URL **completa** del recurso, no solo la base: el adaptador no añade sufijos. Para desarrollo local:

```json
{
  "dataSource": "api",
  "apiUrl": "https://localhost:7184/api/v1/Curriculum/53aae2aa-acfc-4c70-b579-49059c4a441b"
}
```

Los modos son exclusivos: `api` no usa el JSON como respaldo y `json` no intenta la API. Si el origen falla, la vista principal muestra `Ha ocurrido un error al obtener la información.` y el detalle se registra con `console.error` para revisión interna.

Si `config.json` no existe, no se puede leer o contiene un `dataSource` inválido (o `apiUrl` vacía en modo `api`), la aplicación también muestra el error en la vista en lugar de elegir un origen silenciosamente. La cabecera `Cache-Control: no-cache` evita que el navegador conserve una configuración antigua.

Para que `https://localhost:7184` funcione desde el navegador hay que cumplir dos requisitos del backend: confiar el certificado de desarrollo (`dotnet dev-certs https --trust`) y permitir CORS desde `http://localhost:4200`.

---

## Modelo de datos del currículum

Las interfaces viven en `src/app/core/domain/cv.model.ts`; `iCV` agrega las ocho secciones:

| Sección JSON      | Componente        | Contenido                                                        |
| ----------------- | ----------------- | ---------------------------------------------------------------- |
| `profile`         | `Profile`         | Datos generales, cargo y bio corta.                              |
| `profile.presentation` | `Presentation` | Presentación profesional (sección independiente en la vista).     |
| `contact`         | `Contact`         | Medios de contacto con enlaces según su tipo.                    |
| `education`       | `Education`       | Formación académica y certificaciones.                           |
| `category`        | `Category`        | Competencias técnicas agrupadas por categoría.                   |
| `experience`      | `Experience`      | Experiencia laboral y tecnologías utilizadas.                    |
| `project`         | `Project`         | Proyectos y habilidades aplicadas.                               |
| `learning`        | `Learning`        | Aprendizajes/laboratorio y habilidades asociadas.                |
| `additional`      | `Additional`      | Información complementaria (idioma, modalidad, ubicación, etc.). |

El JSON local replica el contrato de la API REST del repositorio `portafolio-backend`, de modo que ambos adaptadores devuelven el mismo tipo `iCV`. Las habilidades pueden tener hijos de forma recursiva; `iSkill` admite `shortName` e `isVisible`, y los enums compartidos `EnumSkillNameDisplay`, `EnumSkillListDisplay`, `EnumSkillVisibleDisplay` y `EnumTimeExperienceDisplay` controlan su presentación. `src/app/features/cv/utils/skill.utils.ts` concentra el filtrado por visibilidad y el formateo recursivo a HTML, que el componente `SkillList` inserta en la vista. `Nav` recibe el CV y calcula qué secciones mostrar.

---

## Decisiones de diseño

- **Hexagonal ligera:** puerto + adaptadores + servicio de aplicación. No se añaden más capas porque sería sobreingeniería para un front; si el proyecto crece, se añade un puerto por agregado (`ProjectsRepository`, etc.).
- **Dominio puro:** `core/domain` contiene solo interfaces, sin dependencias de Angular ni de HTTP.
- **Inversión de dependencias:** `app.config.ts` decide qué adaptador se inyecta; `CVService` solo conoce `CVRepository`.
- **Configuración en runtime:** `provideAppInitializer` lee `config.json` y un `useFactory` resuelve el puerto después, sin recompilar.
- **Sin fallback implícito:** el modo elegido es exclusivo; si falla, el error se muestra y se registra, en lugar de cambiar de origen silenciosamente.
- **Configuración validada:** `config.json` se valida antes de bootstrap; una fuente desconocida o una `apiUrl` faltante se reportan como error.
- **Contrato tipado:** las interfaces reflejan el JSON y el contrato de la API, lo que detecta errores en tiempo de compilación.
- **Utilidades puras:** `skill.utils.ts` no depende de Angular; filtra y formatea habilidades con funciones pequeñas y testeables.
- **Inmutabilidad:** las utilidades reciben `readonly` y copian antes de filtrar, sin mutar los datos de entrada.
- **Una sola responsabilidad:** los componentes solo orquestan con `computed`; `SkillList` delega el filtrado y el formato HTML en `skill.utils.ts`; `Nav` encapsula la lógica de navegación visible.
- **DRY:** `formatSkillsHtml` reutiliza `formatSkillNameDisplay` para los nombres y un único formateador de experiencia; `Category`, `Experience`, `Project` y `Learning` comparten el componente `SkillList`.
- **Testabilidad:** `CVInMemoryRepository` permite probar el servicio de aplicación sin `HttpClient`.
- **Signals:** el estado (`cv`, `isLoading`, `error`) se expone como señales de solo lectura.
- **Privacidad por defecto:** `cv.json` y `profile.png` no se versionan por contener datos personales; los tests usan un fixture anonimizado.
- **Seguridad:** cabeceras de seguridad en `public/_headers` y controles de seguridad en el repositorio (CodeQL, Dependabot, auditoría de dependencias y protección ante exposición de secretos).
- **Evolución:** `rxResource`/`httpResource` están disponibles en Angular 22. `rxResource` puede sustituir a `toSignal` manteniendo el puerto; `httpResource` conviene usarlo solo dentro de los adaptadores para no acoplar la capa de aplicación a HTTP.

### Clean Code y SOLID

| Principio | Aplicación en el proyecto |
| --------- | ------------------------- |
| **SRP** | `skill.utils.ts` solo transforma datos y los componentes solo gestionan estado y plantilla; cada función resuelve una tarea. |
| **OCP** | Un nuevo modo de listado, nombre, visibilidad o experiencia se resuelve en las utilidades, sin tocar los componentes. |
| **DIP** | `CVService` depende del puerto `CVRepository`; el adaptador concreto se inyecta desde `app.config.ts`. |
| **DRY** | Un único punto de filtrado/formateo (`skill.utils.ts`) y enums de presentación centralizados (`cv.enum.ts`). |
| **KISS** | No se añaden servicios ni jerarquías de clases para transformaciones puras: funciones + `computed` cubren la necesidad. |

---

## Puesta en marcha

### Requisitos

- [Node.js](https://nodejs.org/) 22.22+ o 24+
- npm 11+

### 1. Instalar dependencias

```bash
npm install
```

### 2. Preparar los datos locales

Crea estos archivos, que no se versionan por contener información personal:

```text
public/assets/data/cv.json
public/assets/images/profile.png
```

El JSON debe respetar `iCV` en `src/app/core/domain/cv.model.ts`. Ajusta `public/config.json` con `dataSource` en `json` o `api` según el origen que quieras usar.

### 3. Ejecutar el servidor de desarrollo

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200/`.

---

## Build

```bash
npm run build
```

Los artefactos se generan en `dist/portafolio-frontend/browser`. `config.json` y `_headers` se copian automáticamente desde `public/`.

---

## Pruebas

```bash
npm test -- --watch=false
```

| Archivo | Qué cubre |
| ------- | --------- |
| `cv.service.spec.ts` | Estado `cv` / `isLoading` / `error`, mensaje genérico y log ante fallos. |
| `cv.provider.spec.ts` | Selección del adaptador y propagación de errores de configuración. |
| `runtime-config.spec.ts` | Validación de `config.json` y de `apiUrl` en modo `api`. |
| `skill.utils.spec.ts` | Formateo HTML en listado/concatenado, modos de nombre, experiencia y filtrado por visibilidad. |

---

## Despliegue

Cualquier hosting estático sirve; `config.json` se puede cambiar en el despliegue sin reconstruir el bundle.

| Configuración    | Valor                              |
| ---------------- | ---------------------------------- |
| Build command    | `npm run build`                    |
| Output directory | `dist/portafolio-frontend/browser` |

Consideraciones:

- `_headers` es compatible con Cloudflare Pages y Netlify e incluye `no-cache` para `config.json`.
- `cv.json` y `profile.png` deben existir durante el build, o generarse desde secretos del CI.
- Al ser una SPA, conviene redirigir las rutas desconocidas a `index.html` si se añaden rutas.

---

## Seguridad y CI

- **CodeQL**: análisis estático de TypeScript/JavaScript en PRs, push a `main` y ejecución mensual.
- **Dependabot**: actualizaciones mensuales de dependencias npm y GitHub Actions, además de alertas de seguridad.
- **Auditoría de dependencias**: `npm audit` se ejecuta en el workflow de seguridad y deja el reporte como artifact/resumen.
- **Secret scanning y push protection**: habilitados a nivel de repositorio para detectar credenciales y evitar su subida accidental.
- **CI**: build y tests en GitHub Actions con permisos mínimos por job.

---

## Estado del proyecto

- [x] Renderizado dinámico del currículum desde JSON tipado.
- [x] Arquitectura hexagonal (puerto + adaptadores + servicio de aplicación).
- [x] Selección de fuente en runtime mediante `config.json`.
- [x] Errores de carga visibles con log detallado en consola.
- [x] Componentes standalone con signals.
- [x] Habilidades jerárquicas con formato HTML en modo listado o concatenado.
- [x] Layout de una sola columna con navegación sticky por secciones.
- [x] Filtrado de habilidades por visibilidad (`show`/`hidden`).
- [x] Experiencia de habilidades como título, badge o sin mostrar.
- [x] Contactos con enlaces según su tipo.
- [x] Diseño responsive con Tailwind CSS.
- [x] Carga diferida de la página principal.
- [x] Cabeceras de seguridad para hosting estático.
- [x] Pruebas unitarias con repositorio en memoria.
- [x] Consumo de la API REST del backend (endpoint configurado en `config.json`).
- [x] Expandir/colapsar experiencias.
- [x] Componente de iconos (`app-icon`) con registro de Heroicons para proyectos.
- [ ] Iconos para contactos y habilidades.
