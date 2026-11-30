export interface TocItem {
  id: string;
  label: string;
}

export interface TableOfContentsProps {
  items: TocItem[];
  activeSection: string;
  onSectionClick: (id: string) => void;
  className?: string;
}

export interface ContentSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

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