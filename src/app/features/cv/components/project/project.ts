import { Component, input, linkedSignal } from '@angular/core';
import {
  ENUM_SKILL_LIST_DISPLAY,
  ENUM_SKILL_NAME_DISPLAY,
  ENUM_SKILL_VISIBLE_DISPLAY,
  ENUM_TIME_EXPERIENCE_DISPLAY,
} from '@app/core/domain/cv.enum';
import { iCategory, iProject } from '@app/core/domain/cv.model';
import { Icon } from '@app/features/cv/shared/icon/icon';
import { SkillList } from '@app/features/cv/shared/skill-list/skill-list';

interface iProjectView extends iProject {
  showTechnologies: boolean;
}

@Component({
  selector: 'app-project',
  imports: [Icon, SkillList],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  projects = input.required<iProject[]>();
  categories = input.required<iCategory[]>();

  protected readonly enumSkillListDisplay = ENUM_SKILL_LIST_DISPLAY.Concatenated;
  protected readonly enumSkillNameDisplay = ENUM_SKILL_NAME_DISPLAY.Short;
  protected readonly enumSkillVisibleDisplay = ENUM_SKILL_VISIBLE_DISPLAY.Hidden;
  protected readonly enumTimeExperienceDisplay = ENUM_TIME_EXPERIENCE_DISPLAY.None;

  localProjects = linkedSignal<iProjectView[]>(() =>
    this.projects().map((project) => ({
      ...project,
      showTechnologies: false,
    })),
  );

  toggleTechnologies(project: iProjectView): void {
    this.localProjects.update((projects) =>
      projects.map((item) =>
        item === project ? { ...item, showTechnologies: !item.showTechnologies } : item,
      ),
    );
  }
}
