/** One block of an article. Text may use **bold** and [label](href). */
export type Block =
  | { kind: "p"; text: string }
  | { kind: "check"; text: string }
  | { kind: "example"; label: string; text: string };

export type Section = { heading: string; blocks: Block[] };

export type Article = {
  category: string;
  /** Shown on the page and the blog index. Keep in step with datePublished in site.json. */
  date: string;
  readTime: string;
  title: string;
  /** Last words of the title, shown in the accent color. */
  titleAccent: string;
  excerpt: string;
  intro: string[];
  sections: Section[];
  cta: {
    heading: string;
    text: string;
    primary: { label: string; href: string };
    secondary?: { label: string; href: string };
  };
};
