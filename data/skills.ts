export type SkillGroup = {
  id: string;
  title: string;
  slot: string;
  items: string[];
};

/** Known capabilities only. No proficiency ratings by design. */
export const skillGroups: SkillGroup[] = [
  {
    id: "ux",
    slot: "Pouch A",
    title: "UX / Product Design",
    items: [
      "User-centred design",
      "UX research",
      "User personas",
      "Empathy mapping",
      "User journey mapping",
      "Information architecture",
      "Wireframing",
      "Prototyping",
      "Usability testing",
      "Product thinking",
    ],
  },
  {
    id: "ui",
    slot: "Pouch B",
    title: "UI / Visual Design",
    items: [
      "High-fidelity UI design",
      "Responsive web design",
      "Auto Layout",
      "Component design",
      "Visual hierarchy",
      "Interaction design",
    ],
  },
  {
    id: "tools",
    slot: "Pouch C",
    title: "Tools & Technical",
    items: ["Figma", "Framer", "Claude", "ChatGPT", "Basic HTML", "Basic CSS"],
  },
];
