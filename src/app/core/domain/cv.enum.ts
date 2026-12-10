/**
 * Cómo se muestra el nombre de una habilidad.
 */
export const ENUM_SKILL_NAME_DISPLAY = {
  Name: 'name',
  Short: 'short',
  Full: 'full',
} as const;

export type EnumSkillNameDisplay = (typeof ENUM_SKILL_NAME_DISPLAY)[keyof typeof ENUM_SKILL_NAME_DISPLAY];

/**
 * Cómo se muestra el tiempo de experiencia de una habilidad.
 */
export const ENUM_TIME_EXPERIENCE_DISPLAY = {
  Title: 'title',
  Badge: 'badge',
  None: 'ninguno',
} as const;

export type EnumTimeExperienceDisplay = (typeof ENUM_TIME_EXPERIENCE_DISPLAY)[keyof typeof ENUM_TIME_EXPERIENCE_DISPLAY];

/**
 * Cómo se listan las habilidades.
 */
export const ENUM_SKILL_LIST_DISPLAY = {
  List: 'listado',
  Concatenated: 'concatenado',
} as const;

export type EnumSkillListDisplay = (typeof ENUM_SKILL_LIST_DISPLAY)[keyof typeof ENUM_SKILL_LIST_DISPLAY];
