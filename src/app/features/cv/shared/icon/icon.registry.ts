import {
  heroFolder,
  heroQuestionMarkCircle
} from '@ng-icons/heroicons/outline';
import {
  heroFolderSolid,
  heroQuestionMarkCircleSolid
} from '@ng-icons/heroicons/solid';

export const APP_ICONS = {
  heroFolder: heroFolder,
  heroFolderSolid: heroFolderSolid,
  heroQuestionMarkCircle: heroQuestionMarkCircle,
  heroQuestionMarkCircleSolid: heroQuestionMarkCircleSolid
} as const;

export type AppIconName = keyof typeof APP_ICONS;

export const FALLBACK_ICON: AppIconName = 'heroQuestionMarkCircle';

export function resolveIconName(name: string | null | undefined, byDefault: string | null | undefined): AppIconName {
  if (name && name in APP_ICONS) return name as AppIconName;
  if (byDefault && byDefault in APP_ICONS) return byDefault as AppIconName;
  return FALLBACK_ICON;
}
