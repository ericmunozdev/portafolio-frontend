import { Component, input } from '@angular/core';
import { iCategorySkill, iSkill } from '../../../../core/domain/cv.model';
import {
  ShortNameSkillMode,
  formatAllSkills,
  groupSkillsByCategory,
  hasKnownCategory,
} from '../../utils/skill.utils';

@Component({
  selector: 'app-technology-list',
  imports: [],
  templateUrl: './technology-list.html',
  styleUrl: './technology-list.css',
})
export class TechnologyList {
  skills = input.required<iSkill[]>();
  categories = input<iCategorySkill[]>([]);
  shortNameSkill = input<ShortNameSkillMode>('both');

  protected readonly groupSkillsByCategory = groupSkillsByCategory;
  protected readonly formatAllSkills = formatAllSkills;
  protected readonly hasKnownCategory = hasKnownCategory;
}