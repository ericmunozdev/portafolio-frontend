import { Component, input } from '@angular/core';
import { iCategory, iLearning, TypeNameSkill } from '@app/core/domain/cv.model';
import { TechnologyList } from '@app/features/cv/components/technology-list/technology-list';
import { DEFAULT_TYPE_NAME_SKILL } from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-learning',
  imports: [TechnologyList],
  templateUrl: './learning.html',
  styleUrl: './learning.css',
})
export class Learning {
  learnings = input.required<iLearning[]>();
  categories = input<iCategory[]>([]);
  typeNameSkill = input<TypeNameSkill>(DEFAULT_TYPE_NAME_SKILL);
  showCategoryName = input<boolean>(true);
  showHiddenSkill = input<boolean>(true);
}
