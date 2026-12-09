import type { iCV } from '@app/core/domain/cv.model';

/** Datos ficticios: no contiene información personal real. */
export const CV_FIXTURE: iCV = {
  profile: {
    id: 'demo',
    webTitle: 'Portafolio de pruebas',
    fullName: 'Usuario Demo',
    workPosition: 'Desarrollador',
    presentation: 'Datos anonimizados para pruebas unitarias.',
    shortBio: '',
  },
  contact: [
    {
      typeIcon: 'email',
      typeName: 'Email',
      displayName: 'demo@example.com',
      value: 'mailto:demo@example.com',
      position: 1,
    },
  ],
  education: [{ title: 'Grado Demo', institution: 'Universidad Demo', graduationYear: 2020 }],
  category: [
    {
      position: 1,
      name: 'Backend',
      skills: [
        {
          icon: null,
          name: 'C#',
          monthsExperience: 24,
          children: [{ icon: null, name: '.NET', monthsExperience: 12, children: [] }],
        },
      ],
    },
  ],
  experience: [
    {
      company: 'Empresa Demo',
      role: 'Desarrollador',
      startDate: '2020-01',
      endDate: '2022-01',
      responsibility: 'Tareas de ejemplo',
      isCollapse: false,
      skills: [],
    },
  ],
  project: [{ content: 'Proyecto Demo', skills: [] }],
  learning: [{ content: 'Aprendizaje de ejemplo', skills: [] }],
  additional: [{ text: 'Español', description: 'Nativo' }],
};
