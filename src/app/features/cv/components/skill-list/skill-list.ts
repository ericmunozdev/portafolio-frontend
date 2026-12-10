import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { iSkill, TypeNameSkill } from '@app/core/domain/cv.model';
import {
  DEFAULT_TYPE_NAME_SKILL,
  formatSkillExperience,
  formatSkillName,
} from '@app/features/cv/utils/skill.utils';

@Component({
  selector: 'app-skill-list',
  imports: [NgTemplateOutlet],
  templateUrl: './skill-list.html',
  styleUrl: './skill-list.css',
})
export class SkillList {
  skills = input.required<readonly iSkill[]>();
  typeNameSkill = input<TypeNameSkill>(DEFAULT_TYPE_NAME_SKILL);
  experienceDisplay = input<'title' | 'badge'>('title');
  listType = input<'concatenado' | 'listado'>('concatenado');

  protected formatName(skill: iSkill): string {
    return formatSkillName(skill, this.typeNameSkill());
  }

  protected formatExperience(monthsExperience: number): string {
    return formatSkillExperience(monthsExperience, this.experienceDisplay());
  }
}
