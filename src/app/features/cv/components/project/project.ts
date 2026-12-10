import { Component, input } from '@angular/core';
import { ENUM_SKILL_NAME_DISPLAY, type EnumSkillNameDisplay } from '@app/core/domain/cv.enum';
import { iCategory, iProject } from '@app/core/domain/cv.model';
import { TechnologyList } from '@app/features/cv/components/technology-list/technology-list';

@Component({
  selector: 'app-project',
  imports: [TechnologyList],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  projects = input.required<iProject[]>();
  categories = input<iCategory[]>([]);
  enumSkillNameDisplay = input<EnumSkillNameDisplay>(ENUM_SKILL_NAME_DISPLAY.Full);
  showCategoryName = input<boolean>(true);
  showHiddenSkill = input<boolean>(true);
}
