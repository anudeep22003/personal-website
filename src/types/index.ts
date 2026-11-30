export interface BlogMeta {
  slug: string;
  title: string;
  publish_date: string;
  description?: string;
  tags: string[];
  draft: boolean;
}

export interface BlogPost {
  meta: BlogMeta;
  content: string;
}

export interface HomeHighlight {
  name: string;
  desc: string;
  aside?: string;
  href: string;
}

export interface HomePhoto {
  src: string;
  alt: string;
}

export interface HomeContent {
  introPrefix: string;
  roles: string[];
  bio: string;
  highlightsHeading: string;
  highlights: HomeHighlight[];
  photo: HomePhoto;
}
