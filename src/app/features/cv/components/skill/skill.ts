import { Component, computed, input } from '@angular/core';
import { iCategorySkill } from '../../../../core/domain/cv.model';
import {
  ShortNameSkillMode,
  formatSkills,
  sortCategorySkills,
} from '../../utils/skill.utils';

@Component({
  selector: 'app-skill',
  imports: [],
  templateUrl: './skill.html',
  styleUrl: './skill.css',
})
export class Skill {
  skill = input.required<iCategorySkill[]>();
  shortNameSkill = input<ShortNameSkillMode>('both');

  sortedSkill = computed(() => sortCategorySkills(this.skill()));

  protected readonly formatSkills = formatSkills;
}
