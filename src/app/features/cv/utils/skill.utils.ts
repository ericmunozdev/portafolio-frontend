import { ENUM_SKILL_NAME_DISPLAY, EnumSkillNameDisplay } from '@app/core/domain/cv.enum';
import { iSkill } from '@app/core/domain/cv.model';

export function formatSkillNameDisplay(skill: iSkill, skillNameDisplay: EnumSkillNameDisplay): string {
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
