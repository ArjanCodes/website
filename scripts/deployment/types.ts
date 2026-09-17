export type Image = {
  tag: string;
  encoding: string;
};

export type Post = {
  pageId: string;
  slug: string;
  markdown: string;
  images: Image[];
};
