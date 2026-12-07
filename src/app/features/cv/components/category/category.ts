import { Component, computed, input } from '@angular/core';
import { iCategory } from '@app/core/domain/cv.model';
import {
  ShortNameSkillMode,
  formatSkills,
  sortCategorySkills,
} from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  category = input.required<iCategory[]>();
  shortNameSkill = input<ShortNameSkillMode>('both');

  sortedCategories = computed(() => sortCategorySkills(this.category()));

  protected readonly formatSkills = formatSkills;
}
