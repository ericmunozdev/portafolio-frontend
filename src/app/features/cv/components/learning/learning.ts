import { Component, input } from '@angular/core';
import { ENUM_SKILL_NAME_DISPLAY, type EnumSkillNameDisplay } from '@app/core/domain/cv.enum';
import { iCategory, iLearning } from '@app/core/domain/cv.model';
import { TechnologyList } from '@app/features/cv/components/technology-list/technology-list';

@Component({
  selector: 'app-learning',
  imports: [TechnologyList],
  templateUrl: './learning.html',
  styleUrl: './learning.css',
})
export class Learning {
  learnings = input.required<iLearning[]>();
  categories = input<iCategory[]>([]);
  enumSkillNameDisplay = input<EnumSkillNameDisplay>(ENUM_SKILL_NAME_DISPLAY.Full);
  showCategoryName = input<boolean>(true);
  showHiddenSkill = input<boolean>(true);
}
