import { Component, input } from '@angular/core';
import { iCategory, iLearning } from '../../../../core/domain/cv.model';
import { ShortNameSkillMode } from '../../utils/skill.utils';
import { TechnologyList } from '../technology-list/technology-list';

@Component({
  selector: 'app-learning',
  imports: [TechnologyList],
  templateUrl: './learning.html',
  styleUrl: './learning.css',
})
export class Learning {
  learning = input.required<iLearning[]>();
  categories = input<iCategory[]>([]);
  shortNameSkill = input<ShortNameSkillMode>('both');
}
