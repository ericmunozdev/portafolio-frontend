import { Component, computed, input } from '@angular/core';
import { iCV } from '@app/core/domain/cv.model';

interface NavItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-nav',
  imports: [],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  cv = input<iCV | null>(null);

  protected readonly items = computed<NavItem[]>(() => {
    const cv = this.cv();
    if (!cv) return [];

    return [
      { id: 'profile', label: 'Perfil', visible: !!cv!.profile },
      { id: 'experience', label: 'Experiencia', visible: !!cv.experience?.length },
      { id: 'project', label: 'Proyectos', visible: !!cv.project?.length },
      { id: 'learning', label: 'Laboratorio', visible: !!cv.learning?.length },
      { id: 'category', label: 'Competencias', visible: !!cv.category?.length },
      { id: 'education', label: 'Formación', visible: !!cv.education?.length },
    ]
      .filter((item) => item.visible)
      .map(({ id, label }) => ({ id, label }));
  });
}
