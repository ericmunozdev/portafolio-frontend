/**
 *
 */
export const ENUM_SKILL_LIST_DISPLAY = {
  List: 'listado',
  Concatenated: 'concatenado',
} as const;

export type EnumSkillListDisplay =
  (typeof ENUM_SKILL_LIST_DISPLAY)[keyof typeof ENUM_SKILL_LIST_DISPLAY];

/**
 *
 */
export const ENUM_SKILL_NAME_DISPLAY = {
  Name: 'name',
  Short: 'short',
  Full: 'full',
} as const;

export type EnumSkillNameDisplay =
  (typeof ENUM_SKILL_NAME_DISPLAY)[keyof typeof ENUM_SKILL_NAME_DISPLAY];

/**
 *
 */
export const ENUM_SKILL_VISIBLE_DISPLAY = {
  Show: 'show',
  Hidden: 'hidden',
} as const;

export type EnumSkillVisibleDisplay =
  (typeof ENUM_SKILL_VISIBLE_DISPLAY)[keyof typeof ENUM_SKILL_VISIBLE_DISPLAY];

/**
 *
 */
export const ENUM_TIME_EXPERIENCE_DISPLAY = {
  Title: 'title',
  Badge: 'badge',
  None: 'ninguno',
} as const;

export type EnumTimeExperienceDisplay =
  (typeof ENUM_TIME_EXPERIENCE_DISPLAY)[keyof typeof ENUM_TIME_EXPERIENCE_DISPLAY];
