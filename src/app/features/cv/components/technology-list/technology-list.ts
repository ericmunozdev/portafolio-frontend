import { Component, computed, input } from '@angular/core';
import {
  ENUM_TIME_EXPERIENCE_DISPLAY,
  ENUM_SKILL_LIST_DISPLAY,
  ENUM_SKILL_NAME_DISPLAY,
  type EnumTimeExperienceDisplay,
  type EnumSkillListDisplay,
  type EnumSkillNameDisplay,
} from '@app/core/domain/cv.enum';
import { iCategory, iSkill } from '@app/core/domain/cv.model';
import { SkillList } from '@app/features/cv/components/skill-list/skill-list';
import { formatSkillGroups } from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-technology-list',
  imports: [SkillList],
  templateUrl: './technology-list.html',
  styleUrl: './technology-list.css',
})
export class TechnologyList {
  skills = input.required<iSkill[]>();
  categories = input<iCategory[]>([]);
  enumSkillNameDisplay = input<EnumSkillNameDisplay>(ENUM_SKILL_NAME_DISPLAY.Full);
  showHiddenSkill = input<boolean>(true);
  showCategoryName = input<boolean>(true);
  enumTimeExperienceDisplay = input<EnumTimeExperienceDisplay>(ENUM_TIME_EXPERIENCE_DISPLAY.Title);
  enumSkillListDisplay = input<EnumSkillListDisplay>(ENUM_SKILL_LIST_DISPLAY.Concatenated);

  protected readonly groups = computed(() =>
    formatSkillGroups(this.skills(), this.categories(), {
      skillNameDisplay: this.enumSkillNameDisplay(),
      showHiddenSkill: this.showHiddenSkill(),
    }),
  );
}
