import type { iCategorySkill } from '../../../core/domain/cv.model';
import { sortCategorySkills } from './skill.utils';

describe('sortCategorySkills', () => {
  it('ordena categorías y habilidades alfabéticamente por nombre', () => {
    const input: iCategorySkill[] = [
      {
        category: 'Frontend',
        skills: [
          { icon: null, name: 'TypeScript', children: [] },
          { icon: null, name: 'JavaScript', children: [] },
          { icon: null, name: 'React', children: [] },
        ],
      },
      {
        category: 'Backend',
        skills: [{ icon: null, name: 'C#', children: [] }],
      },
      {
        category: 'DevOps y Cloud',
        skills: [{ icon: null, name: 'AWS', children: [] }],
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
      { category: 'Frontend', skills: [{ icon: null, name: 'React', children: [] }] },
      { category: 'Backend', skills: [{ icon: null, name: 'C#', children: [] }] },
    ];

    sortCategorySkills(input);

    expect(input.map((category) => category.category)).toEqual(['Frontend', 'Backend']);
  });
});
