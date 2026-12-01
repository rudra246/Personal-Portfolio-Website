export type Profile = {
  name: string;
  firstName: string;
  role: string;
  creativeIdentity: string;
  tagline: { line: string; attribution: string; support: string };
  /** Real contact details only. Leave null until supplied; null values are never rendered. */
  contact: {
    email: string | null;
    linkedin: string | null;
    resumeUrl: string | null;
  };
};

export const profile: Profile = {
  name: "Rudradeep Roy",
  firstName: "Rudradeep",
  role: "UX / Product Designer",
  creativeIdentity: "The Designer. The Explorer. The Professional Goofball.",
  tagline: {
    line: "No main quest without side quests.",
    attribution: "Rudra's unofficial life philosophy",
    support: "A little curiosity, a little creativity, and a whole lot of adventures.",
  },
  contact: {
    email: null, // TODO: add real email address
    linkedin: null, // TODO: add real LinkedIn profile URL
    resumeUrl: null, // TODO: add resume PDF to /public and set its path
  },
};

export const heroIntro = {
  greeting: "Hey, I'm",
  lead: "A UX/Product Designer, adventure enthusiast and a professional overthinker with an unhealthy number of hobbies.",
  body: "From chasing basketballs and lifting barbells to playing guitar, making art and getting lost in anime, I'm always exploring something new. Somewhere along the way, I discovered UX design — a place where my curiosity, creativity and love for solving problems could finally team up.",
  signoff: "Welcome to my little corner of the internet.",
};

/** Approved long-form About copy, grouped into story beats for the reacting mascot. */
export type AboutBeat = {
  mood: "happy" | "thinking" | "surprised" | "zone";
  bubble: string;
  paragraphs: string[];
};

export const aboutIntro = {
  opener: "Well, hello there! I'm Rudradeep Roy!",
  beats: [
    {
      mood: "happy",
      bubble: "Hi! Pull up a chair.",
      paragraphs: [
        "UX Designer by profession, professional goofball by nature, and an adventurer by questionable life decisions.",
        "If life were an anime, I'd probably be that one character who somehow manages to get involved in every possible side quest.",
        "One day, you'll find me on a basketball court or a football field. The next, I might be swimming, strumming my guitar, making a questionable piece of artwork, or disappearing into an anime marathon with a manga collection waiting on the side.",
        "And then there's the gym. I've got quite a thing for lifting heavy things and putting them back down again. What started as an interest in fitness gradually turned into a full-blown love for powerlifting.",
      ],
    },
    {
      mood: "thinking",
      bubble: "Wait. How do people use this?",
      paragraphs: [
        "But here's where things get interesting.",
        "Somewhere along this never-ending adventure of hobbies, curiosity and experimentation, I stumbled upon the world of UX design. I became fascinated by how people interact with things, how everyday problems can turn into opportunities, and how thoughtful design can make someone's life a little easier.",
      ],
    },
    {
      mood: "surprised",
      bubble: "It was all connected?!",
      paragraphs: [
        "Before I knew it, I was sketching ideas, exploring user experiences and eventually taking on one of my own biggest side quests: building a fitness app focused on powerlifting.",
        "Turns out, all those seemingly unrelated interests had something in common after all — curiosity, creativity and a constant desire to make things better.",
      ],
    },
    {
      mood: "zone",
      bubble: "Next episode loading…",
      paragraphs: [
        "When I'm not designing, lifting or getting distracted by yet another interesting hobby, there's a pretty good chance I'm watching anime, obsessing over furry little creatures or finding something new to get ridiculously excited about.",
      ],
    },
  ] satisfies AboutBeat[],
  closing: "So, that's me! A little goofy, endlessly curious, occasionally overambitious, and always ready for the next adventure.",
  afterword: "The journey's still unfolding, and honestly, I wouldn't have it any other way.",
  question: "Now, enough about me. What adventure are we going on?",
};
