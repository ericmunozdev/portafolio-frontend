import { iCategorySkill, iSkill } from '../../../core/domain/cv.model';

function isSkillVisible(skill: iSkill): boolean {
  return skill.isVisible !== false;
}

export function getVisibleSkills(skills: iSkill[]): iSkill[] {
  return skills.filter(isSkillVisible).map((skill) => ({
    ...skill,
    children: getVisibleSkills(skill.children ?? []),
  }));
}

export function hasVisibleCategorySkills(categories: iCategorySkill[]): boolean {
  return categories.some((category) => getVisibleSkills(category.skills).length > 0);
}

type SkillCategoryOrder = {
  categoryPosition: number;
  categoryName: string;
  order: number;
};

function buildSkillCategoryIndex(
  categories: iCategorySkill[],
): Map<string, SkillCategoryOrder> {
  const index = new Map<string, SkillCategoryOrder>();
  const sortedCategories = [...categories].sort(
    (a, b) =>
      a.position - b.position || a.category.localeCompare(b.category, 'es'),
  );

  sortedCategories.forEach((category) => {
    let order = 0;

    const visit = (skills: iSkill[]): void => {
      for (const skill of skills) {
        const key = skill.name.trim().toLocaleLowerCase('es');
        if (!index.has(key)) {
          index.set(key, {
            categoryPosition: category.position,
            categoryName: category.category,
            order,
          });
        }
        order += 1;
        visit(skill.children ?? []);
      }
    };

    visit(category.skills);
  });

  return index;
}

/**
 * Ordena habilidades según el orden de categorías del CV.
 * Las habilidades que no existan en el catálogo de categorías se dejan al final,
 * preservando un orden alfabético estable entre ellas.
 * No muta el listado recibido.
 */
export function sortSkillsByCategory(
  skills: iSkill[],
  categories: iCategorySkill[],
): iSkill[] {
  const index = buildSkillCategoryIndex(categories);

  return [...skills].sort((a, b) => {
    const aKey = a.name.trim().toLocaleLowerCase('es');
    const bKey = b.name.trim().toLocaleLowerCase('es');
    const aOrder = index.get(aKey);
    const bOrder = index.get(bKey);

    if (aOrder && bOrder) {
      return (
        aOrder.categoryPosition - bOrder.categoryPosition ||
        aOrder.categoryName.localeCompare(bOrder.categoryName, 'es') ||
        aOrder.order - bOrder.order ||
        a.name.localeCompare(b.name, 'es')
      );
    }

    if (aOrder) return -1;
    if (bOrder) return 1;
    return a.name.localeCompare(b.name, 'es');
  });
}

/**
 * Filtra habilidades visibles, ordena las categorías por posición (con el nombre como
 * desempate) y sus habilidades alfabéticamente por nombre.
 * No muta el listado recibido.
 */
export function sortCategorySkills(categories: iCategorySkill[]): iCategorySkill[] {
  return [...categories]
    .map((category) => ({
      ...category,
      skills: getVisibleSkills(category.skills),
    }))
    .filter((category) => category.skills.length > 0)
    .sort(
      (a, b) =>
        a.position - b.position || a.category.localeCompare(b.category, 'es'),
    )
    .map((category) => ({
      ...category,
      skills: [...category.skills].sort((a, b) => a.name.localeCompare(b.name, 'es')),
    }));
}

/**
 * Define cómo se muestra el nombre de una habilidad:
 * - `name`: solo el nombre.
 * - `short`: solo el nombre corto (si no existe, usa el nombre).
 * - `both`: nombre con el nombre corto entre paréntesis (si existe).
 */
export type ShortNameSkillMode = 'name' | 'short' | 'both';

const DEFAULT_SHORT_NAME_SKILL_MODE: ShortNameSkillMode = 'both';

function formatSkillName(skill: iSkill, mode: ShortNameSkillMode): string {
  const shortName = skill.shortName?.trim();

  switch (mode) {
    case 'name':
      return skill.name;
    case 'short':
      return shortName || skill.name;
    case 'both':
      return shortName ? `${skill.name} (${shortName})` : skill.name;
  }
}

/**
 * Formatea una habilidad y sus dependencias.
 * Ej: { name: 'C#', children: [{ name: '.NET 6' }, { name: '.NET 8', children: [{ name: 'ASP.NET Core' }, { name: 'EF Core' }] }] } -> 'C# (.NET 6 | .NET 8 (ASP.NET Core | EF Core))'
 */
export function formatSkill(
  skill: iSkill,
  mode: ShortNameSkillMode = DEFAULT_SHORT_NAME_SKILL_MODE,
): string {
  const visibleChildren = getVisibleSkills(skill.children ?? []);
  const name = formatSkillName(skill, mode);

  if (!visibleChildren.length) {
    return name;
  }

  return `${name} (${visibleChildren.map((child) => formatSkill(child, mode)).join(' | ')})`;
}

export interface iSkillGroup {
  category: string;
  skills: iSkill[];
}

export function hasKnownCategory(groups: iSkillGroup[]): boolean {
  return groups.some((group) => group.category !== 'Otras');
}

/**
 * Agrupa habilidades por categoría según el catálogo del CV.
 * Respeta el orden de categorías y el orden de skills dentro de cada categoría.
 * Las habilidades no encontradas en el catálogo se agrupan al final como "Otras".
 */
export function groupSkillsByCategory(
  skills: iSkill[],
  categories: iCategorySkill[],
): iSkillGroup[] {
  const index = buildSkillCategoryIndex(categories);
  const groups = new Map<string, { position: number; category: string; skills: iSkill[] }>();
  const unknown: iSkill[] = [];

  for (const skill of sortSkillsByCategory(skills, categories)) {
    const key = skill.name.trim().toLocaleLowerCase('es');
    const info = index.get(key);
    if (!info) {
      unknown.push(skill);
      continue;
    }

    const groupKey = `${info.categoryPosition}::${info.categoryName}`;
    const existing = groups.get(groupKey);
    if (existing) {
      existing.skills.push(skill);
    } else {
      groups.set(groupKey, {
        position: info.categoryPosition,
        category: info.categoryName,
        skills: [skill],
      });
    }
  }

  const result: iSkillGroup[] = [...groups.values()]
    .sort(
      (a, b) =>
        a.position - b.position || a.category.localeCompare(b.category, 'es'),
    )
    .map(({ category, skills }) => ({ category, skills }));

  if (unknown.length) {
    result.push({ category: 'Otras', skills: unknown });
  }

  return result;
}

/**
 * Formatea todas las habilidades (incluidas las no visibles) agrupadas por categoría.
 * Ej: "Backend: C# (.NET 8); Frontend: React".
 * Si no se entregan categorías, delega al formateo plano.
 */
export function formatAllSkillsByCategory(
  skills: iSkill[],
  mode: ShortNameSkillMode = DEFAULT_SHORT_NAME_SKILL_MODE,
  categories: iCategorySkill[] = [],
): string {
  if (!categories.length) {
    return formatAllSkills(skills, mode);
  }

  const groups = groupSkillsByCategory(skills, categories);
  if (!groups.length) {
    return '';
  }

  const hasKnownCategory = groups.some((group) => group.category !== 'Otras');
  return groups
    .map((group) => {
      const formatted = group.skills
        .map((skill) => formatAllSkill(skill, mode))
        .join(', ');
      return hasKnownCategory ? `${group.category}: ${formatted}` : formatted;
    })
    .join('; ');
}

/**
 * Formatea un listado de habilidades visibles separándolas por coma.
 */
export function formatSkills(
  skills: iSkill[],
  mode: ShortNameSkillMode = DEFAULT_SHORT_NAME_SKILL_MODE,
  categories?: iCategorySkill[],
): string {
  const visibleSkills = getVisibleSkills(skills);
  const orderedSkills = categories
    ? sortSkillsByCategory(visibleSkills, categories)
    : visibleSkills;

  return orderedSkills.map((skill) => formatSkill(skill, mode)).join(', ');
}

/**
 * Formatea un listado de habilidades incluyendo también las no visibles.
 * Útil para contextos donde se deben mostrar todas las tecnologías asociadas.
 */
export function formatAllSkills(
  skills: iSkill[],
  mode: ShortNameSkillMode = DEFAULT_SHORT_NAME_SKILL_MODE,
  categories?: iCategorySkill[],
): string {
  const orderedSkills = categories ? sortSkillsByCategory(skills, categories) : skills;

  return orderedSkills.map((skill) => formatAllSkill(skill, mode)).join(', ');
}

function formatAllSkill(skill: iSkill, mode: ShortNameSkillMode): string {
  const children = skill.children ?? [];
  const name = formatSkillName(skill, mode);

  if (!children.length) {
    return name;
  }

  return `${name} (${children.map((child) => formatAllSkill(child, mode)).join(' | ')})`;
}
