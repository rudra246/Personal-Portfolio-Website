export type ExperienceEntry = {
  organisation: string;
  label: string;
  /** Only real, confirmed dates. null = not stated on the site. */
  period: string | null;
  /** Responsibilities/outcomes. Leave null until real details are supplied; null is not rendered. */
  details: string[] | null;
};

/** Internships, in the order they happened (confirmed: Vyomni first, then 3 Wired Minds). */
export const internships: ExperienceEntry[] = [
  {
    organisation: "Vyomni-Solutions LLP",
    label: "UI/UX Intern",
    period: null, // TODO: add exact dates if you want them shown
    details: null, // TODO: add real responsibilities
  },
  {
    organisation: "3 Wired Minds",
    label: "Intern",
    period: null, // TODO: add exact role title and dates
    details: null, // TODO: add real responsibilities
  },
];

export const internshipSummary = "Approximately eight months of internship experience across two startups.";

export const learning: ExperienceEntry[] = [
  {
    organisation: "GrowthSchool",
    label: "UX Design mentorship · six months, completed",
    period: "Jan – Jun 2025",
    details: null,
  },
];
