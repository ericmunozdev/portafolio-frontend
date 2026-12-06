import { Component, input } from '@angular/core';
import { iCategorySkill, iProjectSkill } from '../../../../core/domain/cv.model';
import { ShortNameSkillMode } from '../../utils/skill.utils';
import { TechnologyList } from '../technology-list/technology-list';

@Component({
  selector: 'app-project-skill',
  imports: [TechnologyList],
  templateUrl: './project-skill.html',
  styleUrl: './project-skill.css',
})
export class ProjectSkill {
  projectSkill = input.required<iProjectSkill[]>();
  categories = input<iCategorySkill[]>([]);
  shortNameSkill = input<ShortNameSkillMode>('both');
}
