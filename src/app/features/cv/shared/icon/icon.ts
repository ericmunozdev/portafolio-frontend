import { Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { APP_ICONS, resolveIconName } from './icon.registry';

@Component({
  selector: 'app-icon',
  imports: [NgIcon],
  templateUrl: './icon.html',
  viewProviders: [provideIcons(APP_ICONS)],
})
export class Icon {
  name = input<string | null | undefined>(null);
  default = input<string | null | undefined>(null);
  size = input('1.5rem');

  protected readonly resolvedName = computed(() => resolveIconName(this.name(), this.default()));
}
