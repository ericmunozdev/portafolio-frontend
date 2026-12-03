import type { iCategorySkill } from '../../../core/domain/cv.model';
import { formatSkills, getVisibleSkills, sortCategorySkills } from './skill.utils';

describe('skill.utils', () => {
  it('ordena categorías y habilidades alfabéticamente por nombre', () => {
    const input: iCategorySkill[] = [
      {
        category: 'Frontend',
        skills: [
          { icon: null, name: 'TypeScript', isVisible: true, children: [] },
          { icon: null, name: 'JavaScript', isVisible: true, children: [] },
          { icon: null, name: 'React', isVisible: true, children: [] },
        ],
      },
      {
        category: 'Backend',
        skills: [{ icon: null, name: 'C#', isVisible: true, children: [] }],
      },
      {
        category: 'DevOps y Cloud',
        skills: [{ icon: null, name: 'AWS', isVisible: true, children: [] }],
      },
    ];

    const result = sortCategorySkills(input);

    expect(result.map((category) => category.category)).toEqual([
      'Backend',
      'DevOps y Cloud',
      'Frontend',
    ]);
    expect(result[2].skills.map((skill) => skill.name)).toEqual([
      'JavaScript',
      'React',
      'TypeScript',
    ]);
  });

  it('no muta el listado original', () => {
    const input: iCategorySkill[] = [
      { category: 'Frontend', skills: [{ icon: null, name: 'React', isVisible: true, children: [] }] },
      { category: 'Backend', skills: [{ icon: null, name: 'C#', isVisible: true, children: [] }] },
    ];

    sortCategorySkills(input);

    expect(input.map((category) => category.category)).toEqual(['Frontend', 'Backend']);
  });

  it('filtra skills no visibles en competencias técnicas', () => {
    const input: iCategorySkill[] = [
      {
        category: 'Backend',
        skills: [
          { icon: null, name: 'C#', isVisible: true, children: [] },
          { icon: null, name: 'Java', isVisible: false, children: [] },
        ],
      },
      {
        category: 'Oculta',
        skills: [{ icon: null, name: 'Cobol', isVisible: false, children: [] }],
      },
    ];

    const result = sortCategorySkills(input);

    expect(result).toEqual([
      {
        category: 'Backend',
        skills: [{ icon: null, name: 'C#', isVisible: true, children: [] }],
      },
    ]);
  });

  it('filtra children no visibles al formatear', () => {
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

    expect(getVisibleSkills(skills)).toEqual([
      {
        icon: null,
        name: 'C#',
        isVisible: true,
        children: [{ icon: null, name: '.NET 8', isVisible: true, children: [] }],
      },
    ]);
    expect(formatSkills(skills)).toBe('C# (.NET 8)');
  });

  it('agrega el shortName como sufijo al nombre de la skill', () => {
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
});
