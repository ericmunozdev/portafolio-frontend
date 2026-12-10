import {
  ENUM_SKILL_LIST_DISPLAY,
  ENUM_SKILL_NAME_DISPLAY,
  ENUM_SKILL_VISIBLE_DISPLAY,
  ENUM_TIME_EXPERIENCE_DISPLAY,
} from '@app/core/domain/cv.enum';
import type { iSkill } from '@app/core/domain/cv.model';
import { formatSkillNameDisplay, formatSkillsHtml, type iSkillDisplayOptions } from './skill.utils';

function skill(name: string, overrides: Partial<iSkill> = {}): iSkill {
  return {
    icon: null,
    shortName: null,
    name,
    isVisible: true,
    monthsExperience: 0,
    children: [],
    ...overrides,
  };
}

function nodeSkill(): iSkill {
  return skill('Node', {
    monthsExperience: 18,
    children: [
      skill('Express', { shortName: 'X', monthsExperience: 6 }),
      skill('Nest', { monthsExperience: 12 }),
    ],
  });
}

function options(overrides: Partial<iSkillDisplayOptions> = {}): iSkillDisplayOptions {
  return {
    enumSkillListDisplay: ENUM_SKILL_LIST_DISPLAY.List,
    enumSkillNameDisplay: ENUM_SKILL_NAME_DISPLAY.Name,
    enumSkillVisibleDisplay: ENUM_SKILL_VISIBLE_DISPLAY.Show,
    enumTimeExperienceDisplay: ENUM_TIME_EXPERIENCE_DISPLAY.None,
    ...overrides,
  };
}

describe('formatSkillNameDisplay', () => {
  it('usa el nombre, el corto o ambos según el modo', () => {
    const value = skill('Express', { shortName: 'X' });

    expect(formatSkillNameDisplay(value, ENUM_SKILL_NAME_DISPLAY.Name)).toBe('Express');
    expect(formatSkillNameDisplay(value, ENUM_SKILL_NAME_DISPLAY.Short)).toBe('X');
    expect(formatSkillNameDisplay(value, ENUM_SKILL_NAME_DISPLAY.Full)).toBe('Express (X)');
  });

  it('recurre al nombre cuando no hay nombre corto', () => {
    const value = skill('Nest', { shortName: '  ' });

    expect(formatSkillNameDisplay(value, ENUM_SKILL_NAME_DISPLAY.Short)).toBe('Nest');
    expect(formatSkillNameDisplay(value, ENUM_SKILL_NAME_DISPLAY.Full)).toBe('Nest');
  });
});

describe('formatSkillsHtml', () => {
  it('genera el listado sin experiencia', () => {
    expect(formatSkillsHtml([nodeSkill()], options())).toBe(
      '<li>Node</li><ul class="skill-list"><li>Express</li><li>Nest</li></ul>',
    );
  });

  it('genera el concatenado sin experiencia', () => {
    const config = options({ enumSkillListDisplay: ENUM_SKILL_LIST_DISPLAY.Concatenated });

    expect(formatSkillsHtml([nodeSkill()], config)).toBe('Node (Express | Nest)');
  });

  it('aplica el nombre corto y el nombre completo a los hijos', () => {
    const shortConfig = options({ enumSkillNameDisplay: ENUM_SKILL_NAME_DISPLAY.Short });
    const fullConfig = options({
      enumSkillListDisplay: ENUM_SKILL_LIST_DISPLAY.Concatenated,
      enumSkillNameDisplay: ENUM_SKILL_NAME_DISPLAY.Full,
    });

    expect(formatSkillsHtml([nodeSkill()], shortConfig)).toBe(
      '<li>Node</li><ul class="skill-list"><li>X</li><li>Nest</li></ul>',
    );
    expect(formatSkillsHtml([nodeSkill()], fullConfig)).toBe('Node (Express (X) | Nest)');
  });

  it('agrega la experiencia como title en el listado', () => {
    const config = options({ enumTimeExperienceDisplay: ENUM_TIME_EXPERIENCE_DISPLAY.Title });

    expect(formatSkillsHtml([nodeSkill()], config)).toBe(
      '<li><span title="1.5 años de experiencia">Node</span></li>' +
        '<ul class="skill-list"><li><span title="0.5 años de experiencia">Express</span></li>' +
        '<li><span title="1 año de experiencia">Nest</span></li></ul>',
    );
  });

  it('agrega la experiencia como title en el concatenado', () => {
    const config = options({
      enumSkillListDisplay: ENUM_SKILL_LIST_DISPLAY.Concatenated,
      enumTimeExperienceDisplay: ENUM_TIME_EXPERIENCE_DISPLAY.Title,
    });

    expect(formatSkillsHtml([nodeSkill()], config)).toBe(
      '<span title="1.5 años de experiencia">Node</span> ' +
        '(<span title="0.5 años de experiencia">Express</span> | ' +
        '<span title="1 año de experiencia">Nest</span>)',
    );
  });

  it('agrega la experiencia como badge en el listado', () => {
    const config = options({ enumTimeExperienceDisplay: ENUM_TIME_EXPERIENCE_DISPLAY.Badge });

    expect(formatSkillsHtml([nodeSkill()], config)).toBe(
      '<li>Node <span class="skill-badge">1.5</span></li>' +
        '<ul class="skill-list"><li>Express <span class="skill-badge">0.5</span></li>' +
        '<li>Nest <span class="skill-badge">1.0</span></li></ul>',
    );
  });

  it('agrega la experiencia como badge en el concatenado', () => {
    const config = options({
      enumSkillListDisplay: ENUM_SKILL_LIST_DISPLAY.Concatenated,
      enumTimeExperienceDisplay: ENUM_TIME_EXPERIENCE_DISPLAY.Badge,
    });

    expect(formatSkillsHtml([nodeSkill()], config)).toBe(
      'Node <span class="skill-badge">1.5</span> ' +
        '(Express <span class="skill-badge">0.5</span> | ' +
        'Nest <span class="skill-badge">1.0</span>)',
    );
  });

  it('muestra todas las habilidades cuando el modo de visibilidad es Show', () => {
    const skills = [skill('Node', { children: [skill('Nest', { isVisible: false })] })];

    expect(formatSkillsHtml(skills, options())).toBe(
      '<li>Node</li><ul class="skill-list"><li>Nest</li></ul>',
    );
  });

  it('omite las habilidades ocultas y sus descendientes en modo Hidden', () => {
    const skills = [
      skill('Node', {
        children: [
          skill('Express', { isVisible: false, children: [skill('Cors')] }),
          skill('Nest'),
        ],
      }),
      skill('Java', { isVisible: false }),
    ];
    const config = options({ enumSkillVisibleDisplay: ENUM_SKILL_VISIBLE_DISPLAY.Hidden });

    expect(formatSkillsHtml(skills, config)).toBe(
      '<li>Node</li><ul class="skill-list"><li>Nest</li></ul>',
    );
  });

  it('omite las habilidades ocultas también en el concatenado', () => {
    const skills = [
      skill('Node', {
        children: [skill('Express', { isVisible: false }), skill('Nest')],
      }),
      skill('Java', { isVisible: false }),
    ];
    const config = options({
      enumSkillListDisplay: ENUM_SKILL_LIST_DISPLAY.Concatenated,
      enumSkillVisibleDisplay: ENUM_SKILL_VISIBLE_DISPLAY.Hidden,
    });

    expect(formatSkillsHtml(skills, config)).toBe('Node (Nest)');
  });

  it('mantiene las habilidades sin isVisible definido en modo Hidden', () => {
    const value = skill('Node', { isVisible: undefined });
    const config = options({ enumSkillVisibleDisplay: ENUM_SKILL_VISIBLE_DISPLAY.Hidden });

    expect(formatSkillsHtml([value], config)).toBe('<li>Node</li>');
  });

  it('no muta las habilidades al filtrar por visibilidad', () => {
    const skills = [skill('Node', { children: [skill('Nest', { isVisible: false })] })];
    const config = options({ enumSkillVisibleDisplay: ENUM_SKILL_VISIBLE_DISPLAY.Hidden });

    formatSkillsHtml(skills, config);

    expect(skills[0].children).toHaveLength(1);
  });

  it('procesa varios niveles de hijos y varias habilidades raíz', () => {
    const skills = [
      skill('Node', { children: [skill('Express', { children: [skill('Cors')] })] }),
      skill('Java'),
    ];
    const config = options({ enumSkillListDisplay: ENUM_SKILL_LIST_DISPLAY.Concatenated });

    expect(formatSkillsHtml(skills, config)).toBe('Node (Express (Cors)), Java');
    expect(formatSkillsHtml(skills, options())).toBe(
      '<li>Node</li><ul class="skill-list"><li>Express</li><ul class="skill-list"><li>Cors</li></ul></ul><li>Java</li>',
    );
  });

  it('devuelve una cadena vacía cuando no hay habilidades', () => {
    expect(formatSkillsHtml([], options())).toBe('');
  });

  it('escapa el contenido de los nombres', () => {
    const config = options({ enumSkillListDisplay: ENUM_SKILL_LIST_DISPLAY.Concatenated });

    expect(formatSkillsHtml([skill('<script>"Node"</script>')], config)).toBe(
      '&lt;script&gt;&quot;Node&quot;&lt;/script&gt;',
    );
  });
});
