import { Component, input } from '@angular/core';
import { iExperience } from '../../../../core/domain/cv.model';
import { SkillNameMode, formatAllSkills } from '../../utils/skill.utils';

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  experience = input.required<iExperience[]>();
  nameMode = input<SkillNameMode>('both');

  protected readonly formatAllSkills = formatAllSkills;
}
