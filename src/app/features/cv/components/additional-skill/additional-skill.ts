import { Component, input } from '@angular/core';
import { iAdditionalSkill, iCategorySkill } from '../../../../core/domain/cv.model';
import { ShortNameSkillMode } from '../../utils/skill.utils';
import { TechnologyList } from '../technology-list/technology-list';

@Component({
  selector: 'app-additional-skill',
  imports: [TechnologyList],
  templateUrl: './additional-skill.html',
  styleUrl: './additional-skill.css',
})
export class AdditionalSkill {
  additional = input.required<iAdditionalSkill[]>();
  categories = input<iCategorySkill[]>([]);
  shortNameSkill = input<ShortNameSkillMode>('both');
}
