import type { SpeakingTopic } from "../types/speaking-topic.types";

export const initialSpeakingTopics: SpeakingTopic[] = [
  {
    id: "topic-1",
    title: "The Future of Leadership",
    slug: "the-future-of-leadership",
    summary: "Leading when the old rules no longer work.",
    description:
      "An exploration of modern leadership, organisational change, and the evolving responsibilities of leaders in a changing world.",
    status: "published",
    featured: true,
    order: 1,
  },
  {
    id: "topic-2",
    title: "Beyond the Startup Mindset",
    slug: "beyond-the-startup-mindset",
    summary: "Building businesses that outgrow their founders.",
    description:
      "A practical discussion about sustainable growth, business systems, and building organisations that can scale beyond their founders.",
    status: "published",
    featured: true,
    order: 2,
  },
  {
    id: "topic-3",
    title: "The Strategy Advantage",
    slug: "the-strategy-advantage",
    summary: "Stop being busy. Start being intentional.",
    description:
      "Understanding how intentional decisions, strategic thinking, and clear priorities create a meaningful competitive advantage.",
    status: "published",
    featured: false,
    order: 3,
  },
  {
    id: "topic-4",
    title: "Rethinking Business in the Digital Age",
    slug: "rethinking-business-in-the-digital-age",
    summary: "The future won't wait for your organisation to catch up.",
    description:
      "Examining digital transformation, innovation, and how organisations can adapt to changing technologies and customer expectations.",
    status: "draft",
    featured: false,
    order: 4,
  },
  {
    id: "topic-5",
    title: "The Human Side of Business",
    slug: "the-human-side-of-business",
    summary: "People build businesses. Leadership determines what they become.",
    description:
      "A conversation about people, workplace culture, trust, and the human decisions behind successful organisations.",
    status: "draft",
    featured: false,
    order: 5,
  },
];
