import {
  ENUM_SKILL_LIST_DISPLAY,
  ENUM_SKILL_NAME_DISPLAY,
  ENUM_SKILL_VISIBLE_DISPLAY,
  ENUM_TIME_EXPERIENCE_DISPLAY,
  type EnumSkillListDisplay,
  type EnumSkillNameDisplay,
  type EnumSkillVisibleDisplay,
  type EnumTimeExperienceDisplay,
} from '@app/core/domain/cv.enum';
import { iSkill } from '@app/core/domain/cv.model';

export interface iSkillDisplayOptions {
  enumSkillListDisplay: EnumSkillListDisplay;
  enumSkillNameDisplay: EnumSkillNameDisplay;
  enumSkillVisibleDisplay: EnumSkillVisibleDisplay;
  enumTimeExperienceDisplay: EnumTimeExperienceDisplay;
}

export function formatSkillNameDisplay(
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
 * Devuelve las habilidades como HTML listo para insertar en la vista.
 * El listado usa `<li>` y `<ul>`; el concatenado usa comas y `|` para los hijos.
 */
export function formatSkillsHtml(skills: readonly iSkill[], options: iSkillDisplayOptions): string {
  const visibleSkills = filterByVisibility(skills, options.enumSkillVisibleDisplay);

  if (options.enumSkillListDisplay === ENUM_SKILL_LIST_DISPLAY.List) {
    return visibleSkills.map((skill) => formatSkillListItem(skill, options)).join('');
  }

  return visibleSkills.map((skill) => formatSkillConcatenated(skill, options)).join(', ');
}

/**
 * Con `Show` devuelve todas las habilidades. Con `Hidden` omite las que
 * tienen `isVisible: false`, incluidos sus descendientes.
 */
function filterByVisibility(
  skills: readonly iSkill[],
  skillVisibleDisplay: EnumSkillVisibleDisplay,
): readonly iSkill[] {
  if (skillVisibleDisplay !== ENUM_SKILL_VISIBLE_DISPLAY.Hidden) {
    return skills;
  }

  return skills
    .filter((skill) => skill.isVisible !== false)
    .map((skill) => ({
      ...skill,
      children: [...filterByVisibility(skill.children ?? [], skillVisibleDisplay)],
    }));
}

function formatSkillListItem(skill: iSkill, options: iSkillDisplayOptions): string {
  const item = `<li>${formatSkillContent(skill, options)}</li>`;

  if (!skill.children?.length) {
    return item;
  }

  const children = skill.children.map((child) => formatSkillListItem(child, options)).join('');
  return `${item}<ul class="skill-list">${children}</ul>`;
}

function formatSkillConcatenated(skill: iSkill, options: iSkillDisplayOptions): string {
  const content = formatSkillContent(skill, options);

  if (!skill.children?.length) {
    return content;
  }

  const children = skill.children
    .map((child) => formatSkillConcatenated(child, options))
    .join(' | ');
  return `${content} (${children})`;
}

function formatSkillContent(skill: iSkill, options: iSkillDisplayOptions): string {
  const name = escapeHtml(formatSkillNameDisplay(skill, options.enumSkillNameDisplay));

  switch (options.enumTimeExperienceDisplay) {
    case ENUM_TIME_EXPERIENCE_DISPLAY.None:
      return name;
    case ENUM_TIME_EXPERIENCE_DISPLAY.Title:
      return `<span title="${formatExperienceTitle(skill.monthsExperience)}">${name}</span>`;
    case ENUM_TIME_EXPERIENCE_DISPLAY.Badge:
      return `${name} <span class="skill-badge">${formatExperienceBadge(skill.monthsExperience)}</span>`;
  }
}

function formatExperienceTitle(monthsExperience: number): string {
  const years = monthsExperience / 12;
  const formattedYears = Number(years.toFixed(1)).toString();
  const unit = years === 1 ? 'año' : 'años';

  return `${formattedYears} ${unit} de experiencia`;
}

function formatExperienceBadge(monthsExperience: number): string {
  return (monthsExperience / 12).toFixed(1);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
