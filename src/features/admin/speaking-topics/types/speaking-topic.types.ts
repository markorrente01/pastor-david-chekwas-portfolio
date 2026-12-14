export type TopicStatus = "draft" | "published" | "archived";

export interface SpeakingTopic {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  status: TopicStatus;
  featured: boolean;
  order: number;
}

export interface SpeakingTopicFormValues {
  title: string;
  summary: string;
  description: string;
  status: TopicStatus;
  featured: boolean;
}
