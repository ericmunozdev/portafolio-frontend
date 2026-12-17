import { Component, input } from '@angular/core';
import {
  ENUM_SKILL_LIST_DISPLAY,
  ENUM_SKILL_NAME_DISPLAY,
  ENUM_SKILL_VISIBLE_DISPLAY,
  ENUM_TIME_EXPERIENCE_DISPLAY,
} from '@app/core/domain/cv.enum';
import { iCategory, iLearning } from '@app/core/domain/cv.model';
import { SkillList } from '@app/features/cv/shared/skill-list/skill-list';

@Component({
  selector: 'app-learning',
  imports: [SkillList],
  templateUrl: './learning.html',
  styleUrl: './learning.css',
})
export class Learning {
  learnings = input.required<iLearning[]>();
  categories = input.required<iCategory[]>();

  protected readonly enumSkillListDisplay = ENUM_SKILL_LIST_DISPLAY.Concatenated;
  protected readonly enumSkillNameDisplay = ENUM_SKILL_NAME_DISPLAY.Full;
  protected readonly enumSkillVisibleDisplay = ENUM_SKILL_VISIBLE_DISPLAY.Hidden;
  protected readonly enumTimeExperienceDisplay = ENUM_TIME_EXPERIENCE_DISPLAY.None;
}
