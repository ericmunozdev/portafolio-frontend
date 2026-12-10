import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import {
  ENUM_SKILL_LIST_DISPLAY,
  ENUM_SKILL_NAME_DISPLAY,
  ENUM_TIME_EXPERIENCE_DISPLAY,
  type EnumSkillListDisplay,
  type EnumSkillNameDisplay,
  type EnumTimeExperienceDisplay,
} from '@app/core/domain/cv.enum';
import { iSkill } from '@app/core/domain/cv.model';
import {
  formatSkillExperience,
  formatSkillName,
} from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-skill-list',
  imports: [NgTemplateOutlet],
  templateUrl: './skill-list.html',
  styleUrl: './skill-list.css',
})
export class SkillList {
  skills = input.required<readonly iSkill[]>();

  enumSkillListDisplay = input<EnumSkillListDisplay>(ENUM_SKILL_LIST_DISPLAY.Concatenated);
  enumSkillNameDisplay = input<EnumSkillNameDisplay>(ENUM_SKILL_NAME_DISPLAY.Full);
  enumTimeExperienceDisplay = input<EnumTimeExperienceDisplay>(ENUM_TIME_EXPERIENCE_DISPLAY.Title);

  protected readonly ENUM_TIME_EXPERIENCE_DISPLAY = ENUM_TIME_EXPERIENCE_DISPLAY;

  protected formatName(skill: iSkill): string {
    return formatSkillName(skill, this.enumSkillNameDisplay());
  }

  protected formatExperience(monthsExperience: number): string {
    return formatSkillExperience(monthsExperience, this.enumTimeExperienceDisplay());
  }
}
