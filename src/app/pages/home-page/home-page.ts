import { Component, inject, effect } from '@angular/core';
import { Title } from '@angular/platform-browser';

import { CVService } from '../../core/application/cv.service';

import { Additional } from '../../features/cv/components/additional/additional';
import { Category } from '../../features/cv/components/category/category';
import { Contact } from '../../features/cv/components/contact/contact';
import { Education } from '../../features/cv/components/education/education';
import { Experience } from '../../features/cv/components/experience/experience';
import { Learning } from '../../features/cv/components/learning/learning';
import { Profile } from '../../features/cv/components/profile/profile';
import { Project } from '../../features/cv/components/project/project';

@Component({
  selector: 'app-home-page',
  imports: [Additional, Category, Contact, Education, Experience, Learning, Profile, Project],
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
