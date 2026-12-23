export interface iProfile {
  id: string;
  webTitle: string;
  fullName: string;
  workPosition: string | null;
  presentation: string;
  shortBio: string | null;
}

export interface iContact {
  typeIcon: string | null;
  typeName: string;
  displayName: string;
  value: string;
  url: string;
  position: number;
}

export interface iEducation {
  title: string;
  institution: string;
  graduationYear: number | null;
  isCertification: boolean;
  isHighlighted: boolean;
}

export interface iSkill {
  icon: string | null;
  name: string;
  shortName?: string | null;
  isVisible?: boolean;
  monthsExperience: number;
  children: iSkill[];
}

export interface iCategory {
  name: string;
  position: number;
  skills: iSkill[];
}

export interface iExperience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  responsibility: string;
  metric: string | null;
  isCollapse: boolean;
  skills: iSkill[];
}

export interface iProject {
  stateCode: string;
  stateName: string;
  statePosition: number;
  icon: string | null;
  title: string;
  description: string;
  websiteUrl: string | null;
  repositoryUrl: string | null;
  skills: iSkill[];
}

export interface iLearning {
  content: string;
  skills: iSkill[];
}

export interface iAdditional {
  text: string;
  description: string | null;
}

export interface iCV {
  profile: iProfile;
  contact: iContact[];
  education: iEducation[];
  category: iCategory[];
  experience: iExperience[];
  project: iProject[];
  learning: iLearning[];
  additional: iAdditional[];
}
