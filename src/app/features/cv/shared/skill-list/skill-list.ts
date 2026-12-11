import { Component, computed, input } from '@angular/core';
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
import { formatSkillsHtml } from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-skill-list',
  imports: [],
  templateUrl: './skill-list.html',
  styleUrl: './skill-list.css',
})
export class SkillList {
  skills = input.required<readonly iSkill[]>();

  enumSkillListDisplay = input<EnumSkillListDisplay>(ENUM_SKILL_LIST_DISPLAY.Concatenated);
  enumSkillNameDisplay = input<EnumSkillNameDisplay>(ENUM_SKILL_NAME_DISPLAY.Full);
  enumSkillVisibleDisplay = input<EnumSkillVisibleDisplay>(ENUM_SKILL_VISIBLE_DISPLAY.Show);
  enumTimeExperienceDisplay = input<EnumTimeExperienceDisplay>(ENUM_TIME_EXPERIENCE_DISPLAY.None);

  protected readonly ENUM_SKILL_LIST_DISPLAY = ENUM_SKILL_LIST_DISPLAY;

  protected readonly skillsHtml = computed(() =>
    formatSkillsHtml(this.skills(), {
      enumSkillListDisplay: this.enumSkillListDisplay(),
      enumSkillNameDisplay: this.enumSkillNameDisplay(),
      enumSkillVisibleDisplay: this.enumSkillVisibleDisplay(),
      enumTimeExperienceDisplay: this.enumTimeExperienceDisplay(),
    }),
  );
}
