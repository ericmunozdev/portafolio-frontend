import { Component, input } from '@angular/core';
import { iCategory, iProject } from '../../../../core/domain/cv.model';
import { ShortNameSkillMode } from '../../utils/skill.utils';
import { TechnologyList } from '../technology-list/technology-list';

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
