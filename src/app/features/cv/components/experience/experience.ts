import { Component, input } from '@angular/core';
import { iCategory, iExperience, TypeNameSkill } from '@app/core/domain/cv.model';
import { TechnologyList } from '@app/features/cv/components/technology-list/technology-list';

@Component({
  selector: 'app-experience',
  imports: [TechnologyList],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  experiences = input.required<iExperience[]>();
  categories = input<iCategory[]>([]);
  typeNameSkill = input<TypeNameSkill>('full');
  showCategoryName = input<boolean>(true);
  showHiddenSkill = input<boolean>(true);
}
