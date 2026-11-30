import fm from "front-matter";
import type { BlogMeta, BlogPost } from "@/types";

interface RawFrontmatter {
  title?: string;
  publish_date?: string | Date;
  description?: string;
  tags?: string[];
  draft?: boolean;
}

const rawPostModules = import.meta.glob<string>("../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function normalizeDate(value: string | Date | undefined): string {
  if (value instanceof Date) {
    return value.toISOString().split("T")[0];
  }
  return value ? String(value) : "";
}

function loadAllPosts(): BlogPost[] {
  const posts: BlogPost[] = [];

  for (const [filepath, raw] of Object.entries(rawPostModules)) {
    const slug = filepath.split("/").pop()?.replace(/\.md$/, "");
    if (!slug) continue;

    const { attributes, body } = fm<RawFrontmatter>(raw);

    posts.push({
      meta: {
        slug,
        title: attributes.title ?? slug,
        publish_date: normalizeDate(attributes.publish_date),
        description: attributes.description,
        tags: Array.isArray(attributes.tags) ? attributes.tags : [],
        draft: Boolean(attributes.draft),
      },
      content: body.trimStart(),
    });
  }

  return posts.sort(
    (a, b) =>
      new Date(b.meta.publish_date).getTime() -
      new Date(a.meta.publish_date).getTime()
  );
}

const ALL_POSTS: BlogPost[] = loadAllPosts();

export function getAllPosts(): BlogMeta[] {
  return ALL_POSTS.filter((post) => !post.meta.draft).map((post) => post.meta);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return ALL_POSTS.find((post) => post.meta.slug === slug);
}
