export const sections = [
  { id: "home", label: "Home", stop: "The adventure begins" },
  { id: "about", label: "About", stop: "Meet the main character" },
  { id: "experience", label: "Experience", stop: "Quest log" },
  { id: "skills", label: "Skills", stop: "Inventory" },
  { id: "work", label: "Work", stop: "Project board" },
  { id: "side-quests", label: "Side Quests", stop: "Side quests" },
  { id: "contact", label: "Contact", stop: "Next adventure" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
