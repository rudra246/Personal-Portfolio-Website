export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  cover: { src: string; alt: string } | null;
  href: string | null;
};

/** Intentionally empty until real case studies are ready. The Work section shows an empty state. */
export const projects: Project[] = [];
