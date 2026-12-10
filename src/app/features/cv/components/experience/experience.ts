import { Component, input, linkedSignal } from '@angular/core';
import { iCategory, iExperience, TypeNameSkill } from '@app/core/domain/cv.model';
import { TechnologyList } from '@app/features/cv/components/technology-list/technology-list';
import { DEFAULT_TYPE_NAME_SKILL } from '@app/features/cv/utils/skill.utils';

interface iExperienceView extends iExperience {
  showExperiencie: boolean;
  showTechnologies: boolean;
}

@Component({
  selector: 'app-experience',
  imports: [TechnologyList],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})

export class Experience {
  experiences = input.required<iExperience[]>();
  categories = input<iCategory[]>([]);
  typeNameSkill = input<TypeNameSkill>(DEFAULT_TYPE_NAME_SKILL);
  showCategoryName = input<boolean>(true);
  showHiddenSkill = input<boolean>(true);

  localExperiences = linkedSignal<iExperienceView[]>(() =>
    this.experiences().map((experience) => ({
      ...experience,
      showExperiencie: experience.isCollapse,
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
