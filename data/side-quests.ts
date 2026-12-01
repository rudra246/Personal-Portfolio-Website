export type SideQuestArt =
  | { kind: "mascot"; src: string; alt: string; width: number; height: number }
  | { kind: "doodle"; doodle: "waves" | "panel" | "paw" };

export type SideQuest = {
  id: string;
  title: string;
  interests: string[];
  note: string;
  art: SideQuestArt;
};

/** Real interests only. Notes describe the hobby, never achievements or rankings. */
export const sideQuests: SideQuest[] = [
  {
    id: "court",
    title: "The Court",
    interests: ["Basketball", "Football"],
    note: "On a basketball court one day, a football field the next.",
    art: { kind: "mascot", src: "/illustrations/mascot/basketball.webp", alt: "Illustrated Rudra grinning with a basketball", width: 228, height: 205 },
  },
  {
    id: "water",
    title: "The Water",
    interests: ["Swimming"],
    note: "Swimming, for when the brain needs a quiet lap.",
    art: { kind: "doodle", doodle: "waves" },
  },
  {
    id: "music",
    title: "The Music",
    interests: ["Guitar"],
    note: "Strumming the guitar in between everything else.",
    art: { kind: "mascot", src: "/illustrations/mascot/guitar.webp", alt: "Illustrated Rudra playing an acoustic guitar", width: 300, height: 235 },
  },
  {
    id: "artist",
    title: "The Artist",
    interests: ["Artwork", "Drawing"],
    note: "Making art. Some of it questionable, all of it fun.",
    art: { kind: "mascot", src: "/illustrations/mascot/working.webp", alt: "Illustrated Rudra drawing on a tablet", width: 195, height: 190 },
  },
  {
    id: "anime",
    title: "The Anime Arc",
    interests: ["Anime", "Manga"],
    note: "Anime marathons, with a manga collection waiting on the side.",
    art: { kind: "doodle", doodle: "panel" },
  },
  {
    id: "strength",
    title: "The Strength Arc",
    interests: ["Weightlifting", "Powerlifting"],
    note: "Lifting heavy things and putting them back down. The hobby that started my powerlifting app.",
    art: { kind: "mascot", src: "/illustrations/mascot/deadlift.webp", alt: "Illustrated Rudra setting up a deadlift", width: 222, height: 270 },
  },
  {
    id: "soft-spot",
    title: "The Soft Spot",
    interests: ["Furry pets", "Animals"],
    note: "A strong affection for furry pets and little creatures of every kind.",
    art: { kind: "doodle", doodle: "paw" },
  },
];
