import { TestBed } from '@angular/core/testing';
import type { iSkill } from '@app/core/domain/cv.model';
import { SkillList } from './skill-list';

describe('SkillList', () => {
  const skills: iSkill[] = [
    {
      icon: null,
      name: 'C#',
      shortName: 'CSharp',
      monthsExperience: 18,
      children: [
        {
          icon: null,
          name: '.NET',
          monthsExperience: 12,
          children: [],
        },
      ],
    },
  ];

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('muestra la experiencia como title en cada skill, incluidos los hijos', () => {
    TestBed.configureTestingModule({ imports: [SkillList] });
    const fixture = TestBed.createComponent(SkillList);
    fixture.componentRef.setInput('skills', skills);
    fixture.detectChanges();

    const renderedSkills: HTMLSpanElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('span[title]'),
    );

    expect(renderedSkills.map((skill) => skill.textContent?.trim())).toEqual([
      'C# (CSharp)',
      '.NET',
    ]);
    expect(renderedSkills.map((skill) => skill.getAttribute('title'))).toEqual([
      '1,5 años de experiencia',
      '1 año de experiencia',
    ]);

    const textContent = (fixture.nativeElement.textContent as string).replace(/\s+/g, ' ').trim();
    expect(textContent).toBe('C# (CSharp) (.NET)');
  });

  it('muestra la experiencia como badge cuando experienceDisplay es badge', () => {
    TestBed.configureTestingModule({ imports: [SkillList] });
    const fixture = TestBed.createComponent(SkillList);
    fixture.componentRef.setInput('skills', skills);
    fixture.componentRef.setInput('experienceDisplay', 'badge');
    fixture.detectChanges();

    const badges: HTMLSpanElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('.skill-experience-badge'),
    );

    expect(badges.map((badge) => badge.textContent?.trim())).toEqual(['1,5', '1']);
    expect(fixture.nativeElement.querySelector('span[title]')).toBeNull();
  });
});
