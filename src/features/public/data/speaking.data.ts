export interface SpeakingTopic {
  number: string;
  category: string;
  title: string;
  description: string;
}

export interface SpeakingFormat {
  number: string;
  title: string;
  description: string;
}

export const speakingTopics: SpeakingTopic[] = [
  {
    number: "01",
    category: "Leadership",
    title: "The Future of Leadership",
    description: "Leading when the old rules no longer work.",
  },
  {
    number: "02",
    category: "Entrepreneurship",
    title: "Beyond the Startup Mindset",
    description: "Building businesses that outgrow their founders.",
  },
  {
    number: "03",
    category: "Strategy",
    title: "The Strategy Advantage",
    description: "Stop being busy. Start being intentional.",
  },
  {
    number: "04",
    category: "Innovation",
    title: "Rethinking Business in the Digital Age",
    description:
      "The future won't wait for your organization to catch up.",
  },
  {
    number: "05",
    category: "People & Culture",
    title: "The Human Side of Business",
    description:
      "People build businesses. Leadership determines what they become.",
  },
];

export const speakingFormats: SpeakingFormat[] = [
  {
    number: "01",
    title: "Keynote presentations",
    description:
      "A focused perspective that challenges conventional thinking and moves audiences to action.",
  },
  {
    number: "02",
    title: "Panel conversations",
    description:
      "Thoughtful contributions that bring depth, clarity and a fresh perspective to the discussion.",
  },
  {
    number: "03",
    title: "Fireside chats",
    description:
      "Honest, engaging conversations around leadership, business and the ideas shaping tomorrow.",
  },
  {
    number: "04",
    title: "Workshops",
    description:
      "Practical sessions that turn important ideas into useful strategies and action.",
  },
];
