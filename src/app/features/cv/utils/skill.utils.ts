import {
  ENUM_SKILL_NAME_DISPLAY,
  ENUM_TIME_EXPERIENCE_DISPLAY,
  type EnumSkillNameDisplay,
  type EnumTimeExperienceDisplay,
} from '@app/core/domain/cv.enum';
import { iCategory, iSkill } from '@app/core/domain/cv.model';

const OTHER_CATEGORY_NAME = 'Otras';

export interface iFormatSkillOptions {
  skillNameDisplay?: EnumSkillNameDisplay;
  showHiddenSkill?: boolean;
}

export interface iFormattedCategory extends iCategory {
  skillsText: string;
}

export interface iFormattedSkillGroup {
  category: string | null;
  skills: readonly iSkill[];
  skillsText: string;
}

export interface iSkillGroup {
  category: string | null;
  skills: readonly iSkill[];
}

type SkillCategoryInfo = {
  category: iCategory;
  order: number;
};

/**
 * Construye un índice por nombre de habilidad (incluyendo descendientes)
 * para saber a qué categoría pertenece cada una.
 */
function buildSkillCategoryIndex(categories: readonly iCategory[]): Map<string, SkillCategoryInfo> {
  const index = new Map<string, SkillCategoryInfo>();

  for (const category of sortCategoriesByPosition(categories)) {
    let order = 0;

    const visit = (skills: readonly iSkill[]): void => {
      for (const skill of skills) {
        const key = normalizeSkillName(skill.name);

        if (!index.has(key)) {
          index.set(key, { category, order });
        }

        order += 1;
        visit(skill.children ?? []);
      }
    };

    visit(category.skills);
  }

  return index;
}

/**
 * Filtra habilidades no visibles de forma recursiva.
 * Si `showHiddenSkill` es true, devuelve todas sin considerar `isVisible`.
 */
export function filterVisibleSkills(skills: readonly iSkill[], showHiddenSkill: boolean): iSkill[] {
  if (showHiddenSkill) {
    return [...skills];
  }

  return skills
    .filter((skill) => skill.isVisible === true)
    .map((skill) => ({
      ...skill,
      children: filterVisibleSkills(skill.children ?? [], showHiddenSkill),
    }));
}

/**
 * Ordena las categorías por posición y nombre, filtra las skills no visibles,
 * formatea el texto de cada categoría y omite las que no tienen skills visibles.
 */
export function formatCategories(
  categories: readonly iCategory[],
  options: iFormatSkillOptions = {},
): iFormattedCategory[] {
  const { skillNameDisplay = ENUM_SKILL_NAME_DISPLAY.Full, showHiddenSkill = true } = options;

  return sortCategoriesByPosition(categories)
    .map((category) => {
      const skills = filterVisibleSkills(category.skills, showHiddenSkill);

      return {
        ...category,
        skills,
        skillsText: formatSkills(skills, skillNameDisplay),
      };
    })
    .filter((category) => category.skillsText.length > 0);
}

/**
 * Formatea una habilidad y sus dependencias.
 * Ej: 'C# (.NET 6 | .NET 8 (ASP.NET Core | EF Core))'
 */
export function formatSkill(
  skill: iSkill,
  skillNameDisplay: EnumSkillNameDisplay,
): string {
  const children = skill.children ?? [];
  const name = formatSkillName(skill, skillNameDisplay);

  if (!children.length) {
    return name;
  }

  return `${name} (${children.map((child) => formatSkill(child, skillNameDisplay)).join(' | ')})`;
}

/**
 * Formatea la experiencia de una habilidad en años, con hasta un decimal.
 */
export function formatSkillExperience(
  monthsExperience: number,
  enumTimeExperienceDisplay: EnumTimeExperienceDisplay,
): string {
  const years = monthsExperience / 12;
  const formattedYears = years.toLocaleString('es-ES', { maximumFractionDigits: 1 });

  if (enumTimeExperienceDisplay === ENUM_TIME_EXPERIENCE_DISPLAY.Title) {
    const unit = years === 1 ? 'año' : 'años';
    return `${formattedYears} ${unit} de experiencia`;
  }

  return formattedYears;
}

/**
 * Prepara las habilidades para la vista: filtra las no visibles, las agrupa
 * por categoría y formatea el texto de cada grupo según el modo indicado.
 */
export function formatSkillGroups(
  skills: readonly iSkill[],
  categories: readonly iCategory[],
  options: iFormatSkillOptions = {},
): iFormattedSkillGroup[] {
  const { skillNameDisplay = ENUM_SKILL_NAME_DISPLAY.Full, showHiddenSkill = true } = options;
  const visibleSkills = filterVisibleSkills(skills, showHiddenSkill);

  return groupSkillsByCategory(visibleSkills, categories).map((group) => ({
    category: group.category,
    skills: group.skills,
    skillsText: formatSkills(group.skills, skillNameDisplay),
  }));
}

/**
 * Define cómo se muestra el nombre de una habilidad:
 * - `name`: solo el nombre.
 * - `short`: solo el nombre corto (si no existe, usa el nombre).
 * - `full`: nombre con el nombre corto entre paréntesis (si existe).
 */
export function formatSkillName(
  skill: iSkill,
  skillNameDisplay: EnumSkillNameDisplay,
): string {
  const shortName = skill.shortName?.trim();

  switch (skillNameDisplay) {
    case ENUM_SKILL_NAME_DISPLAY.Name:
      return skill.name;
    case ENUM_SKILL_NAME_DISPLAY.Short:
      return shortName || skill.name;
    case ENUM_SKILL_NAME_DISPLAY.Full:
      return shortName ? `${skill.name} (${shortName})` : skill.name;
  }
}

/**
 * Formatea un listado de habilidades separándolas por coma.
 */
export function formatSkills(
  skills: readonly iSkill[],
  skillNameDisplay: EnumSkillNameDisplay,
): string {
  return skills.map((skill) => formatSkill(skill, skillNameDisplay)).join(', ');
}

/**
 * Agrupa las habilidades por categoría usando el nombre como coincidencia.
 * Las categorías se ordenan por posición y nombre. Las habilidades que no
 * pertenecen a ninguna categoría se agrupan al final como "Otras".
 */
export function groupSkillsByCategory(
  skills: readonly iSkill[],
  categories: readonly iCategory[],
): iSkillGroup[] {
  if (!categories.length) {
    return skills.length ? [{ category: null, skills: [...skills] }] : [];
  }

  const index = buildSkillCategoryIndex(categories);
  const grouped = new Map<string, { category: iCategory; skills: iSkill[] }>();
  const unknown: iSkill[] = [];

  for (const skill of skills) {
    const info = index.get(normalizeSkillName(skill.name));

    if (!info) {
      unknown.push(skill);
      continue;
    }

    const key = `${info.category.position}::${info.category.name}`;
    const group = grouped.get(key);

    if (group) {
      group.skills.push(skill);
    } else {
      grouped.set(key, { category: info.category, skills: [skill] });
    }
  }

  const result = [...grouped.values()]
    .sort(
      (a, b) =>
        a.category.position - b.category.position ||
        a.category.name.localeCompare(b.category.name, 'es'),
    )
    .map(({ category, skills: groupSkills }) => ({
      category: category.name,
      skills: [...groupSkills].sort((a, b) => {
        const aOrder = index.get(normalizeSkillName(a.name))?.order ?? 0;
        const bOrder = index.get(normalizeSkillName(b.name))?.order ?? 0;
        return aOrder - bOrder || a.name.localeCompare(b.name, 'es');
      }),
    }));

  if (unknown.length) {
    result.push({ category: OTHER_CATEGORY_NAME, skills: unknown });
  }

  return result;
}

function normalizeSkillName(name: string): string {
  return name.trim().toLocaleLowerCase('es');
}

/**
 * Ordena las categorías por posición y, en caso de empate, por nombre.
 * No muta el listado recibido.
 */
function sortCategoriesByPosition(categories: readonly iCategory[]): iCategory[] {
  return [...categories].sort(
    (a, b) => a.position - b.position || a.name.localeCompare(b.name, 'es'),
  );
}
