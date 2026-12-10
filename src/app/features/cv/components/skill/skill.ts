import { Component, computed, input } from '@angular/core';
import {
  ENUM_SKILL_VISIBLE_DISPLAY,
  ENUM_SKILL_LIST_DISPLAY,
  ENUM_SKILL_NAME_DISPLAY,
  ENUM_TIME_EXPERIENCE_DISPLAY,
  type EnumSkillVisibleDisplay,
  type EnumSkillListDisplay,
  type EnumSkillNameDisplay,
  type EnumTimeExperienceDisplay,
} from '@app/core/domain/cv.enum';
import { iSkill } from '@app/core/domain/cv.model';
import { formatSkillsHtml } from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-skill',
  imports: [],
  templateUrl: './skill.html',
  styleUrl: './skill.css',
})
export class Skill {
  skills = input.required<readonly iSkill[]>();

  enumSkillVisibleDisplay = input<EnumSkillVisibleDisplay>(ENUM_SKILL_VISIBLE_DISPLAY.Show);
  enumSkillListDisplay = input<EnumSkillListDisplay>(ENUM_SKILL_LIST_DISPLAY.Concatenated);
  enumSkillNameDisplay = input<EnumSkillNameDisplay>(ENUM_SKILL_NAME_DISPLAY.Full);
  enumTimeExperienceDisplay = input<EnumTimeExperienceDisplay>(ENUM_TIME_EXPERIENCE_DISPLAY.None);

  protected readonly ENUM_SKILL_LIST_DISPLAY = ENUM_SKILL_LIST_DISPLAY;

  protected readonly skillsHtml = computed(() =>
    formatSkillsHtml(this.skills(), {
      enumSkillListDisplay: this.enumSkillListDisplay(),
      enumSkillNameDisplay: this.enumSkillNameDisplay(),
      enumTimeExperienceDisplay: this.enumTimeExperienceDisplay(),
    }),
  );
}
