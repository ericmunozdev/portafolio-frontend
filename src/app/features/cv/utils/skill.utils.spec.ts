import type { iCategory } from '../../../core/domain/cv.model';
import {
  formatAllSkills,
  formatAllSkillsByCategory,
  formatSkills,
  groupSkillsByCategory,
  sortCategorySkills,
} from './skill.utils';

describe('skill.utils', () => {
  it('ordena categorías por posición y habilidades alfabéticamente por nombre', () => {
    const input: iCategory[] = [
      {
        position: 1,
        name: 'Frontend',
        skills: [
          { icon: null, name: 'TypeScript', isVisible: true, children: [] },
          { icon: null, name: 'JavaScript', isVisible: true, children: [] },
          { icon: null, name: 'React', isVisible: true, children: [] },
        ],
      },
      {
        position: 3,
        name: 'Backend',
        skills: [{ icon: null, name: 'C#', isVisible: true, children: [] }],
      },
      {
        position: 2,
        name: 'DevOps y Cloud',
        skills: [{ icon: null, name: 'AWS', isVisible: true, children: [] }],
      },
    ];

    const result = sortCategorySkills(input);

    expect(result.map((category) => category.name)).toEqual([
      'Frontend',
      'DevOps y Cloud',
      'Backend',
    ]);
    expect(result[0].skills.map((skill) => skill.name)).toEqual([
      'JavaScript',
      'React',
      'TypeScript',
    ]);
  });

  it('no muta el listado original', () => {
    const input: iCategory[] = [
      {
        position: 1,
        name: 'Frontend',
        skills: [{ icon: null, name: 'React', isVisible: true, children: [] }],
      },
      {
        position: 2,
        name: 'Backend',
        skills: [{ icon: null, name: 'C#', isVisible: true, children: [] }],
      },
    ];

    sortCategorySkills(input);

    expect(input.map((category) => category.name)).toEqual(['Frontend', 'Backend']);
  });

  it('descarta categorías sin skills', () => {
    const input: iCategory[] = [
      {
        position: 1,
        name: 'Backend',
        skills: [
          { icon: null, name: 'C#', isVisible: true, children: [] },
          { icon: null, name: 'Java', isVisible: false, children: [] },
        ],
      },
      {
        position: 2,
        name: 'Vacía',
        skills: [],
      },
    ];

    const result = sortCategorySkills(input);

    expect(result).toEqual([
      {
        position: 1,
        name: 'Backend',
        skills: [
          { icon: null, name: 'C#', isVisible: true, children: [] },
          { icon: null, name: 'Java', isVisible: false, children: [] },
        ],
      },
    ]);
  });

  it('formatea los children de forma recursiva', () => {
    const skills = [
      {
        icon: null,
        name: 'C#',
        isVisible: true,
        children: [
          { icon: null, name: '.NET 6', isVisible: false, children: [] },
          { icon: null, name: '.NET 8', isVisible: true, children: [] },
        ],
      },
    ];

    expect(formatSkills(skills)).toBe('C# (.NET 6 | .NET 8)');
  });

  it('formatea skills y sus descendientes anidados', () => {
    const skills = [
      {
        icon: null,
        name: 'C#',
        isVisible: true,
        children: [
          { icon: null, name: '.NET 6', isVisible: false, children: [] },
          {
            icon: null,
            name: '.NET 8',
            isVisible: true,
            children: [
              { icon: null, name: 'ASP.NET Core', isVisible: false, children: [] },
            ],
          },
        ],
      },
      { icon: null, name: 'Java', isVisible: false, children: [] },
    ];

    expect(formatAllSkills(skills)).toBe(
      'C# (.NET 6 | .NET 8 (ASP.NET Core)), Java',
    );
  });

  it('permite elegir entre mostrar el name, el short o ambos', () => {
    const skills = [
      {
        icon: null,
        name: 'Domain Driven Design',
        shortName: 'DDD',
        isVisible: true,
        children: [],
      },
      {
        icon: null,
        name: 'C#',
        isVisible: true,
        children: [],
      },
    ];

    expect(formatSkills(skills, 'name')).toBe('Domain Driven Design, C#');
    expect(formatSkills(skills, 'short')).toBe('DDD, C#');
    expect(formatSkills(skills, 'both')).toBe('Domain Driven Design (DDD), C#');
  });

  it('aplica el modo de nombre también a los children', () => {
    const skills = [
      {
        icon: null,
        name: 'C#',
        shortName: 'CSharp',
        isVisible: false,
        children: [
          {
            icon: null,
            name: 'ASP.NET Core',
            shortName: 'ASP.NET',
            isVisible: false,
            children: [],
          },
        ],
      },
    ];

    expect(formatAllSkills(skills, 'short')).toBe('CSharp (ASP.NET)');
  });

  it('agrega el nombre corto (shortName) como sufijo al nombre de la skill', () => {
    const skills = [
      {
        icon: null,
        name: 'Domain Driven Design',
        shortName: 'DDD',
        isVisible: true,
        children: [],
      },
      {
        icon: null,
        name: 'C#',
        shortName: '   ',
        isVisible: true,
        children: [],
      },
    ];

    expect(formatSkills(skills)).toBe('Domain Driven Design (DDD), C#');
  });

  it('ordena skills segun el orden de categorias al formatear', () => {
    const categories: iCategory[] = [
      {
        position: 0,
        name: 'IA',
        skills: [{ icon: null, name: 'OpenCode', isVisible: true, children: [] }],
      },
      {
        position: 1,
        name: 'Backend',
        skills: [
          {
            icon: null,
            name: 'C#',
            isVisible: true,
            children: [
              { icon: null, name: '.NET 8', isVisible: true, children: [] },
              { icon: null, name: '.NET 6', isVisible: true, children: [] },
            ],
          },
        ],
      },
      {
        position: 2,
        name: 'Frontend',
        skills: [{ icon: null, name: 'React', isVisible: true, children: [] }],
      },
    ];

    const skills = [
      { icon: null, name: 'React', isVisible: true, children: [] },
      { icon: null, name: '.NET 8', isVisible: true, children: [] },
      { icon: null, name: 'OpenCode', isVisible: true, children: [] },
      { icon: null, name: 'C#', isVisible: true, children: [] },
      { icon: null, name: 'Desconocida', isVisible: true, children: [] },
    ];

    expect(formatSkills(skills, 'name', categories)).toBe(
      'OpenCode, C#, .NET 8, React, Desconocida',
    );
    expect(formatAllSkills(skills, 'name', categories)).toBe(
      'OpenCode, C#, .NET 8, React, Desconocida',
    );
  });

  it('agrupa y formatea tecnologias por categoria para experiencias', () => {
    const categories: iCategory[] = [
      {
        position: 0,
        name: 'IA',
        skills: [{ icon: null, name: 'OpenCode', isVisible: true, children: [] }],
      },
      {
        position: 1,
        name: 'Backend',
        skills: [
          {
            icon: null,
            name: 'C#',
            isVisible: true,
            children: [{ icon: null, name: '.NET 8', isVisible: true, children: [] }],
          },
        ],
      },
      {
        position: 2,
        name: 'Frontend',
        skills: [{ icon: null, name: 'React', isVisible: true, children: [] }],
      },
    ];

    const skills = [
      { icon: null, name: 'React', isVisible: true, children: [] },
      { icon: null, name: '.NET 8', isVisible: true, children: [] },
      { icon: null, name: 'OpenCode', isVisible: true, children: [] },
      { icon: null, name: 'Desconocida', isVisible: true, children: [] },
    ];

    expect(groupSkillsByCategory(skills, categories)).toEqual([
      { category: 'IA', skills: [{ icon: null, name: 'OpenCode', isVisible: true, children: [] }] },
      { category: 'Backend', skills: [{ icon: null, name: '.NET 8', isVisible: true, children: [] }] },
      { category: 'Frontend', skills: [{ icon: null, name: 'React', isVisible: true, children: [] }] },
      { category: 'Otras', skills: [{ icon: null, name: 'Desconocida', isVisible: true, children: [] }] },
    ]);

    expect(formatAllSkillsByCategory(skills, 'name', categories)).toBe(
      'IA: OpenCode; Backend: .NET 8; Frontend: React; Otras: Desconocida',
    );
  });
});
