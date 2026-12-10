import { Component, computed, input } from '@angular/core';
import {
  ENUM_SKILL_LIST_DISPLAY,
  ENUM_SKILL_NAME_DISPLAY,
  ENUM_TIME_EXPERIENCE_DISPLAY,
} from '@app/core/domain/cv.enum';
import { iCategory } from '@app/core/domain/cv.model';
import { SkillList } from '@app/features/cv/components/skill-list/skill-list';
import { formatCategories } from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-category',
  imports: [SkillList],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  categories = input.required<iCategory[]>();

  protected readonly enumSkillListDisplay = ENUM_SKILL_LIST_DISPLAY.List;
  protected readonly enumSkillNameDisplay = ENUM_SKILL_NAME_DISPLAY.Full;
  protected readonly enumTimeExperienceDisplay = ENUM_TIME_EXPERIENCE_DISPLAY.Title;

  showHiddenSkill = true;

  protected readonly formattedCategories = computed(() =>
    formatCategories(this.categories(), {
      skillNameDisplay: this.enumSkillNameDisplay,
      showHiddenSkill: this.showHiddenSkill,
    }),
  );
}
