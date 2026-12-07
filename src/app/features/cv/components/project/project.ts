import { Component, input } from '@angular/core';
import { iCategory, iProject } from '@app/core/domain/cv.model';
import { ShortNameSkillMode } from '@app/features/cv/utils/skill.utils';
import { TechnologyList } from '@app/features/cv/components/technology-list/technology-list';

@Component({
  selector: 'app-project',
  imports: [TechnologyList],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  project = input.required<iProject[]>();
  categories = input<iCategory[]>([]);
  shortNameSkill = input<ShortNameSkillMode>('both');
}
