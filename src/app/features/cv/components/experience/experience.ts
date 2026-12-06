import { Component, input } from '@angular/core';
import { iCategorySkill, iExperience } from '../../../../core/domain/cv.model';
import { ShortNameSkillMode } from '../../utils/skill.utils';
import { TechnologyList } from '../technology-list/technology-list';

@Component({
  selector: 'app-experience',
  imports: [TechnologyList],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  experience = input.required<iExperience[]>();
  categories = input<iCategorySkill[]>([]);
  shortNameSkill = input<ShortNameSkillMode>('both');
}
