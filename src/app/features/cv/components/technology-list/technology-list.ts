import { Component, input } from '@angular/core';
import { iCategory, iSkill } from '@app/core/domain/cv.model';
import {
  ShortNameSkillMode,
  formatAllSkills,
  groupSkillsByCategory,
  hasKnownCategory,
} from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-technology-list',
  imports: [],
  templateUrl: './technology-list.html',
  styleUrl: './technology-list.css',
})
export class TechnologyList {
  skills = input.required<iSkill[]>();
  categories = input<iCategory[]>([]);
  shortNameSkill = input<ShortNameSkillMode>('both');

  protected readonly groupSkillsByCategory = groupSkillsByCategory;
  protected readonly formatAllSkills = formatAllSkills;
  protected readonly hasKnownCategory = hasKnownCategory;
}
