export type PageKey = "home" | "about" | "contact";

export type PageContent = Record<string, string>;

export interface WebsitePagesData {
  home: PageContent;
  about: PageContent;
  contact: PageContent;
}
