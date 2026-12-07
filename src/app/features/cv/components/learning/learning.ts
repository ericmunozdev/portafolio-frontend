import { Component, input } from '@angular/core';
import { iCategory, iLearning, TypeNameSkill } from '@app/core/domain/cv.model';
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
  typeNameSkill = input<TypeNameSkill>('full');
  showCategoryName = input<boolean>(true);
  showHiddenSkill = input<boolean>(true);
}
