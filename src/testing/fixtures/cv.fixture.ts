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
      value: 'demo@example.com',
      url: 'mailto:demo@example.com',
      position: 1,
    },
  ],
  education: [
    {
      title: 'Grado Demo',
      institution: 'Universidad Demo',
      graduationYear: 2020,
      isCertification: false,
      isHighlighted: false,
    },
  ],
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
      metric: null,
      isCollapse: false,
      skills: [],
    },
  ],
  project: [
    {
      stateCode: 'demo',
      stateName: 'Demo',
      statePosition: 1,
      icon: null,
      title: 'Proyecto Demo',
      description: 'Proyecto de ejemplo para pruebas.',
      websiteUrl: null,
      repositoryUrl: null,
      skills: [],
    },
  ],
  learning: [{ content: 'Aprendizaje de ejemplo', skills: [] }],
  additional: [{ text: 'Español', description: 'Nativo' }],
};
