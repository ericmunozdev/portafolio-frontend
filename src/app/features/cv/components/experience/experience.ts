import { Component, input } from '@angular/core';
import { iExperience } from '../../../../core/domain/cv.model';
import { formatSkills, getVisibleSkills } from '../../utils/skill.utils';

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  experience = input.required<iExperience[]>();

  protected readonly formatSkills = formatSkills;
  protected readonly getVisibleSkills = getVisibleSkills;
}
