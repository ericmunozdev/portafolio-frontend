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
 * Formatea una habilidad y sus dependencias.
 * Ej: { name: 'C#', children: [{ name: '.NET 6' }, { name: '.NET 8', children: [{ name: 'ASP.NET Core' }, { name: 'EF Core' }] }] } -> 'C# (.NET 6 | .NET 8 (ASP.NET Core | EF Core))'
 */
export function formatSkill(skill: iSkill): string {
  const visibleChildren = getVisibleSkills(skill.children ?? []);
  const shortName = skill.shortName?.trim();
  const name = shortName ? `${skill.name} (${shortName})` : skill.name;

  if (!visibleChildren.length) {
    return name;
  }

  return `${name} (${visibleChildren.map(formatSkill).join(' | ')})`;
}

/**
 * Formatea un listado de habilidades visibles separándolas por coma.
 */
export function formatSkills(skills: iSkill[]): string {
  return getVisibleSkills(skills).map(formatSkill).join(', ');
}
