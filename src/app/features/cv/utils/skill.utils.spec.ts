import type { iCategory, iSkill } from '@app/core/domain/cv.model';
import {
  filterVisibleSkills,
  formatCategories,
  formatSkillExperience,
  formatSkillGroups,
  formatSkills,
  groupSkillsByCategory,
} from './skill.utils';

function skill(name: string, overrides: Partial<iSkill> = {}): iSkill {
  return {
    icon: null,
    name,
    isVisible: true,
    monthsExperience: 0,
    children: [],
    ...overrides,
  };
}

function category(name: string, position: number, skills: iSkill[]): iCategory {
  return { name, position, skills };
}

describe('formatSkills', () => {
  it('separa las skills por coma en modo full', () => {
    const skills = [skill('Domain Driven Design', { shortName: 'DDD' }), skill('C#')];

    expect(formatSkills(skills, 'full')).toBe('Domain Driven Design (DDD), C#');
  });

  it('permite mostrar el name, el short o ambos', () => {
    const skills = [skill('Domain Driven Design', { shortName: 'DDD' }), skill('C#')];

    expect(formatSkills(skills, 'name')).toBe('Domain Driven Design, C#');
    expect(formatSkills(skills, 'short')).toBe('DDD, C#');
    expect(formatSkills(skills, 'full')).toBe('Domain Driven Design (DDD), C#');
  });

  it('ignora un shortName vacío', () => {
    expect(formatSkills([skill('C#', { shortName: '   ' })], 'full')).toBe('C#');
  });

  it('formatea los hijos de forma recursiva', () => {
    const skills = [
      skill('C#', {
        children: [
          skill('.NET 6'),
          skill('.NET 8', {
            children: [skill('ASP.NET Core')],
          }),
        ],
      }),
    ];

    expect(formatSkills(skills, 'name')).toBe('C# (.NET 6 | .NET 8 (ASP.NET Core))');
  });

  it('aplica el modo de nombre también a los hijos', () => {
    const skills = [
      skill('C#', {
        shortName: 'CSharp',
        children: [skill('ASP.NET Core', { shortName: 'ASP.NET' })],
      }),
    ];

    expect(formatSkills(skills, 'short')).toBe('CSharp (ASP.NET)');
  });
});

describe('formatSkillExperience', () => {
  it('convierte los meses a años con hasta un decimal y adapta la unidad', () => {
    expect(formatSkillExperience(12, 'title')).toBe('1 año de experiencia');
    expect(formatSkillExperience(18, 'title')).toBe('1,5 años de experiencia');
    expect(formatSkillExperience(20, 'title')).toBe('1,7 años de experiencia');
    expect(formatSkillExperience(24, 'title')).toBe('2 años de experiencia');
  });

  it('devuelve solo el número de años para badges', () => {
    expect(formatSkillExperience(18, 'badge')).toBe('1,5');
    expect(formatSkillExperience(24, 'badge')).toBe('2');
  });
});

describe('filterVisibleSkills', () => {
  function hiddenTree(): iSkill[] {
    return [
      skill('C#', {
        children: [
          skill('.NET 6', { isVisible: false }),
          skill('.NET 8', {
            children: [skill('ASP.NET Core', { isVisible: false })],
          }),
        ],
      }),
      skill('Java', { isVisible: false }),
    ];
  }

  it('devuelve todas las skills cuando showHiddenSkill es true', () => {
    const skills = hiddenTree();

    expect(filterVisibleSkills(skills, true)).toEqual(skills);
  });

  it('filtra recursivamente cuando showHiddenSkill es false', () => {
    const result = filterVisibleSkills(hiddenTree(), false);

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('C#');
    expect(result[0].children.map((child) => child.name)).toEqual(['.NET 8']);
    expect(result[0].children[0].children).toEqual([]);
  });

  it('oculta un skill aunque tenga hijos visibles', () => {
    const result = filterVisibleSkills(
      [skill('C#', { isVisible: false, children: [skill('.NET 8')] })],
      false,
    );

    expect(result).toEqual([]);
  });

  it('no muta el listado original', () => {
    const skills = hiddenTree();

    filterVisibleSkills(skills, false);

    expect(skills).toHaveLength(2);
    expect(skills[0].children).toHaveLength(2);
  });
});

describe('formatCategories', () => {
  it('ordena por posición y nombre, y omite categorías sin skills', () => {
    const categories: iCategory[] = [
      category('Zeta', 2, [skill('Zeta Skill')]),
      category('Beta', 1, [skill('Beta Skill')]),
      category('Alfa', 1, [skill('Alfa Skill')]),
      category('Vacía', 0, []),
    ];

    const result = formatCategories(categories, { skillNameDisplay: 'name' });

    expect(result.map((item) => item.name)).toEqual(['Alfa', 'Beta', 'Zeta']);
    expect(result.map((item) => item.skillsText)).toEqual([
      'Alfa Skill',
      'Beta Skill',
      'Zeta Skill',
    ]);
  });

  it('omite categorías cuyas skills quedan ocultas', () => {
    const categories = [
      category('Backend', 1, [skill('C#', { isVisible: false })]),
      category('Frontend', 2, [skill('React')]),
    ];

    const result = formatCategories(categories, { showHiddenSkill: false });

    expect(result.map((item) => item.name)).toEqual(['Frontend']);
  });

  it('incluye todas las skills por defecto', () => {
    const categories = [category('Backend', 1, [skill('C#', { isVisible: false })])];

    expect(formatCategories(categories)).toEqual([{ ...categories[0], skillsText: 'C#' }]);
  });
});

describe('groupSkillsByCategory', () => {
  const categories: iCategory[] = [
    category('Frontend', 1, [skill('TypeScript'), skill('JavaScript'), skill('React')]),
    category('Backend', 3, [skill('C#', { children: [skill('.NET 8')] })]),
    category('DevOps y Cloud', 2, [skill('AWS')]),
  ];

  it('ordena categorías por posición y agrupa las skills por nombre', () => {
    const skills = [skill('React'), skill('C#'), skill('AWS'), skill('TypeScript')];

    const groups = groupSkillsByCategory(skills, categories);

    expect(groups.map((group) => group.category)).toEqual([
      'Frontend',
      'DevOps y Cloud',
      'Backend',
    ]);
    expect(groups[0].skills.map((item) => item.name)).toEqual(['TypeScript', 'React']);
    expect(groups[2].skills.map((item) => item.name)).toEqual(['C#']);
  });

  it('desempata por nombre cuando las categorías comparten posición', () => {
    const tiedCategories = [
      category('Zeta', 1, [skill('Zeta Skill')]),
      category('Alfa', 1, [skill('Alfa Skill')]),
    ];

    const groups = groupSkillsByCategory(
      [skill('Zeta Skill'), skill('Alfa Skill')],
      tiedCategories,
    );

    expect(groups.map((group) => group.category)).toEqual(['Alfa', 'Zeta']);
  });

  it('asocia los descendientes por nombre a la categoría de su padre', () => {
    const groups = groupSkillsByCategory([skill('.NET 8')], categories);

    expect(groups).toEqual([{ category: 'Backend', skills: [skill('.NET 8')] }]);
  });

  it('agrupa en Otras las skills desconocidas', () => {
    const groups = groupSkillsByCategory([skill('Desconocida'), skill('React')], categories);

    expect(groups.map((group) => group.category)).toEqual(['Frontend', 'Otras']);
    expect(groups[1].skills).toEqual([skill('Desconocida')]);
  });

  it('ignora mayúsculas y espacios al asociar por nombre', () => {
    const unknown = skill('  react  ');
    const groups = groupSkillsByCategory([unknown], categories);

    expect(groups).toEqual([{ category: 'Frontend', skills: [unknown] }]);
  });

  it('devuelve un grupo sin categoría cuando no se entregan categorías', () => {
    const skills = [skill('React')];

    expect(groupSkillsByCategory(skills, [])).toEqual([{ category: null, skills }]);
  });

  it('devuelve un arreglo vacío cuando no hay skills', () => {
    expect(groupSkillsByCategory([], categories)).toEqual([]);
  });
});

describe('formatSkillGroups', () => {
  const categories: iCategory[] = [
    category('Backend', 1, [skill('C#', { children: [skill('.NET 6'), skill('.NET 8')] })]),
    category('Frontend', 1, [skill('React')]),
  ];

  const skills = [
    skill('React'),
    skill('C#', {
      children: [skill('.NET 6', { isVisible: false }), skill('.NET 8')],
    }),
    skill('Desconocida', { isVisible: false }),
  ];

  it('filtra ocultas, agrupa y formatea el texto de cada categoría', () => {
    expect(
      formatSkillGroups(skills, categories, {
        skillNameDisplay: 'name',
        showHiddenSkill: false,
      }),
    ).toEqual([
      {
        category: 'Backend',
        skills: [skill('C#', { children: [skill('.NET 8')] })],
        skillsText: 'C# (.NET 8)',
      },
      { category: 'Frontend', skills: [skill('React')], skillsText: 'React' },
    ]);
  });

  it('incluye las skills ocultas cuando showHiddenSkill es true', () => {
    expect(
      formatSkillGroups(skills, categories, {
        skillNameDisplay: 'name',
        showHiddenSkill: true,
      }),
    ).toEqual([
      {
        category: 'Backend',
        skills: [skills[1]],
        skillsText: 'C# (.NET 6 | .NET 8)',
      },
      { category: 'Frontend', skills: [skills[0]], skillsText: 'React' },
      { category: 'Otras', skills: [skills[2]], skillsText: 'Desconocida' },
    ]);
  });

  it('usa el modo full y muestra todas las skills por defecto', () => {
    const withShortName = [skill('C#', { shortName: 'CSharp' })];

    expect(formatSkillGroups(withShortName, [])).toEqual([
      { category: null, skills: withShortName, skillsText: 'C# (CSharp)' },
    ]);
  });
});
