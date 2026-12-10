import { Component, computed, input } from '@angular/core';
import { iCategory, TypeNameSkill } from '@app/core/domain/cv.model';
import { SkillList } from '@app/features/cv/components/skill-list/skill-list';
import { DEFAULT_TYPE_NAME_SKILL, formatCategories } from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-category',
  imports: [SkillList],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  categories = input.required<iCategory[]>();
  typeNameSkill = input<TypeNameSkill>(DEFAULT_TYPE_NAME_SKILL);
  showHiddenSkill = input<boolean>(true);
  experienceDisplay = input<'title' | 'badge'>('title');
  listType = input<'concatenado' | 'listado'>('listado');

  protected readonly formattedCategories = computed(() =>
    formatCategories(this.categories(), {
      mode: this.typeNameSkill(),
      showHiddenSkill: this.showHiddenSkill(),
    }),
  );
}
