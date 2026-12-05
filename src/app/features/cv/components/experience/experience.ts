import { Component, input } from '@angular/core';
import { iCategorySkill, iExperience } from '../../../../core/domain/cv.model';
import {
  SkillNameMode,
  formatAllSkills,
  groupSkillsByCategory,
} from '../../utils/skill.utils';

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  experience = input.required<iExperience[]>();
  categories = input<iCategorySkill[]>([]);
  nameMode = input<SkillNameMode>('both');

  protected readonly groupSkillsByCategory = groupSkillsByCategory;
  protected readonly formatAllSkills = formatAllSkills;

  protected hasKnownCategory(groups: { category: string }[]): boolean {
    return groups.some((group) => group.category !== 'Otras');
  }
}
