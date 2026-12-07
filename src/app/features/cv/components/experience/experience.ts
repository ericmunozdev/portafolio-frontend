import { Component, input } from '@angular/core';
import { iCategory, iExperience } from '@app/core/domain/cv.model';
import { ShortNameSkillMode } from '@app/features/cv/utils/skill.utils';
import { TechnologyList } from '@app/features/cv/components/technology-list/technology-list';

@Component({
  selector: 'app-experience',
  imports: [TechnologyList],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  experience = input.required<iExperience[]>();
  categories = input<iCategory[]>([]);
  shortNameSkill = input<ShortNameSkillMode>('both');
}
