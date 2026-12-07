import { Component, computed, input } from '@angular/core';
import { iCategory, iSkill, TypeNameSkill } from '@app/core/domain/cv.model';
import {
  DEFAULT_TYPE_NAME_SKILL,
  formatSkillGroups,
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
  typeNameSkill = input<TypeNameSkill>(DEFAULT_TYPE_NAME_SKILL);
  showHiddenSkill = input<boolean>(true);
  showCategoryName = input<boolean>(true);

  protected readonly groups = computed(() =>
    formatSkillGroups(this.skills(), this.categories(), {
      mode: this.typeNameSkill(),
      showHiddenSkill: this.showHiddenSkill(),
    }),
  );
}
