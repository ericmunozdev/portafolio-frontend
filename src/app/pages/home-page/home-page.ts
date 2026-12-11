import { Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

import { CVService } from '@app/core/application/cv.service';

import { Additional } from '@app/features/cv/components/additional/additional';
import { Category } from '@app/features/cv/components/category/category';
import { Contact } from '@app/features/cv/components/contact/contact';
import { Education } from '@app/features/cv/components/education/education';
import { Experience } from '@app/features/cv/components/experience/experience';
import { Learning } from '@app/features/cv/components/learning/learning';
import { Presentation } from '@app/features/cv/components/presentation/presentation';
import { Profile } from '@app/features/cv/components/profile/profile';
import { Project } from '@app/features/cv/components/project/project';
import { SectionNav } from '@app/features/cv/shared/section-nav/section-nav';

@Component({
  selector: 'app-home-page',
  imports: [
    Additional,
    Category,
    Contact,
    Education,
    Experience,
    Learning,
    Presentation,
    Profile,
    Project,
    SectionNav,
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  private cvService = inject(CVService);
  private titleService = inject(Title);

  cv = this.cvService.cv;
  isLoading = this.cvService.isLoading;
  error = this.cvService.error;

  constructor() {
    effect(() => {
      const cv = this.cv();

      if (cv) {
        this.titleService.setTitle(cv.profile.webTitle);
      }
    });
  }
}
