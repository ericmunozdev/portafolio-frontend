import { Component, computed, input } from '@angular/core';
import { iCategory, TypeNameSkill } from '@app/core/domain/cv.model';
import {
  filterVisibleSkills,
  formatSkills,
} from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  categories = input.required<iCategory[]>();
  typeNameSkill = input<TypeNameSkill>('full');
  showHiddenSkill = input<boolean>(true);

  protected readonly formattedCategories = computed(() =>
    this.categories().map((category) => ({
      ...category,
      skillsText: formatSkills(
        filterVisibleSkills(category.skills, this.showHiddenSkill()),
        this.typeNameSkill(),
      ),
    })),
  );
}
