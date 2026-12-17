import { Component, input, linkedSignal } from '@angular/core';
import {
  ENUM_SKILL_LIST_DISPLAY,
  ENUM_SKILL_NAME_DISPLAY,
  ENUM_SKILL_VISIBLE_DISPLAY,
  ENUM_TIME_EXPERIENCE_DISPLAY,
} from '@app/core/domain/cv.enum';
import { iCategory, iExperience } from '@app/core/domain/cv.model';
import { SkillList } from '@app/features/cv/shared/skill-list/skill-list';

interface iExperienceView extends iExperience {
  showExperiencie: boolean;
  showTechnologies: boolean;
}

@Component({
  selector: 'app-experience',
  imports: [SkillList],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  experiences = input.required<iExperience[]>();
  categories = input.required<iCategory[]>();

  protected readonly enumSkillListDisplay = ENUM_SKILL_LIST_DISPLAY.Concatenated;
  protected readonly enumSkillNameDisplay = ENUM_SKILL_NAME_DISPLAY.Full;
  protected readonly enumSkillVisibleDisplay = ENUM_SKILL_VISIBLE_DISPLAY.Hidden;
  protected readonly enumTimeExperienceDisplay = ENUM_TIME_EXPERIENCE_DISPLAY.Title;

  localExperiences = linkedSignal<iExperienceView[]>(() =>
    this.experiences().map((experience) => ({
      ...experience,
      showExperiencie: !experience.isCollapse,
      showTechnologies: false,
    })),
  );

  toggleExperience(experience: iExperienceView): void {
    this.localExperiences.update((experiences) =>
      experiences.map((item) =>
        item === experience ? { ...item, showExperiencie: !item.showExperiencie } : item,
      ),
    );
  }

  toggleTechnologies(experience: iExperienceView): void {
    this.localExperiences.update((experiences) =>
      experiences.map((item) =>
        item === experience ? { ...item, showTechnologies: !item.showTechnologies } : item,
      ),
    );
  }
}
