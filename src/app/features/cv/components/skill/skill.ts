import { Component, input } from '@angular/core';
import {
  ENUM_SKILL_LIST_DISPLAY,
  ENUM_SKILL_NAME_DISPLAY,
  ENUM_TIME_EXPERIENCE_DISPLAY,
  EnumSkillListDisplay,
  EnumSkillNameDisplay,
  EnumTimeExperienceDisplay,
} from '@app/core/domain/cv.enum';
import { iSkill } from '@app/core/domain/cv.model';

@Component({
  selector: 'app-skill',
  imports: [],
  templateUrl: './skill.html',
  styleUrl: './skill.css',
})
export class Skill {
  skills = input.required<readonly iSkill[]>();

  enumSkillListDisplay = input<EnumSkillListDisplay>(ENUM_SKILL_LIST_DISPLAY.List);
  enumSkillNameDisplay = input<EnumSkillNameDisplay>(ENUM_SKILL_NAME_DISPLAY.Full);
  enumTimeExperienceDisplay = input<EnumTimeExperienceDisplay>(ENUM_TIME_EXPERIENCE_DISPLAY.Title);
}
