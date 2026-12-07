import { Component, input } from '@angular/core';
import { iCategory, iProject, TypeNameSkill } from '@app/core/domain/cv.model';
import { TechnologyList } from '@app/features/cv/components/technology-list/technology-list';

@Component({
  selector: 'app-project',
  imports: [TechnologyList],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  projects = input.required<iProject[]>();
  categories = input<iCategory[]>([]);
  typeNameSkill = input<TypeNameSkill>('full');
  showCategoryName = input<boolean>(true);
  showHiddenSkill = input<boolean>(true);
}
