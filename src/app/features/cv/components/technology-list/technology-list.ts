import { Component, computed, input } from '@angular/core';
import { iCategory, iSkill, TypeNameSkill } from '@app/core/domain/cv.model';
import { SkillList } from '@app/features/cv/components/skill-list/skill-list';
import { DEFAULT_TYPE_NAME_SKILL, formatSkillGroups } from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-technology-list',
  imports: [SkillList],
  templateUrl: './technology-list.html',
  styleUrl: './technology-list.css',
})
export class TechnologyList {
  skills = input.required<iSkill[]>();
  categories = input<iCategory[]>([]);
  typeNameSkill = input<TypeNameSkill>(DEFAULT_TYPE_NAME_SKILL);
  showHiddenSkill = input<boolean>(true);
  showCategoryName = input<boolean>(true);
  experienceDisplay = input<'title' | 'badge'>('title');
  listType = input<'concatenado' | 'listado'>('concatenado');

  protected readonly groups = computed(() =>
    formatSkillGroups(this.skills(), this.categories(), {
      mode: this.typeNameSkill(),
      showHiddenSkill: this.showHiddenSkill(),
    }),
  );
}
