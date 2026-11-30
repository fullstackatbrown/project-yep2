// The parts of the Applications page that come from Cosmic. applications-mapping.ts converts
// Cosmic's response into this.

export type CurriculumWeek = {
  title: string | null;
  description: string | null;
};

export type ApplicationsContent = {
  yep1Link: string | null;
  yep2Link: string | null;
  highSchoolDeadline: string | null;
  collegeLink: string | null;
  collegeDeadline: string | null;
  curriculum: CurriculumWeek[];
};
