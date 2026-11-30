import React, { useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import { X } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import type { BlogMeta } from "@/types";

type FilterKey = "all" | "technical" | "personal" | "random-musings";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "technical", label: "Technical" },
  { key: "personal", label: "Personal" },
  { key: "random-musings", label: "Random Musings" },
];

function isPersonal(post: BlogMeta): boolean {
  return post.tags.includes("personal");
}

function isRandomMusing(post: BlogMeta): boolean {
  return post.tags.includes("random-musings");
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const PostRow: React.FC<{ post: BlogMeta }> = ({ post }) => (
  <article>
    <Link
      to={`/writings/${post.slug}`}
      className="group block -mx-3 px-3 py-3 rounded-lg hover:bg-neutral-100/70 transition-colors"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
        <h3 className="text-lg text-black leading-snug">
          {post.title}
        </h3>
        <time
          dateTime={post.publish_date}
          className="text-base text-neutral-500 tabular-nums whitespace-nowrap flex-shrink-0"
        >
          {formatDate(post.publish_date)}
        </time>
      </div>
      {post.description && (
        <p className="mt-1 text-lg leading-snug font-serif italic text-neutral-600 line-clamp-2">
          {post.description}
        </p>
      )}
    </Link>
  </article>
);

const BlogListPage: React.FC = () => {
  const posts = getAllPosts();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawFilter = searchParams.get("filter");
  const activeFilter: FilterKey =
    rawFilter === "technical" ||
    rawFilter === "personal" ||
    rawFilter === "random-musings"
      ? rawFilter
      : "all";

  const { technicalPosts, personalPosts, randomMusingPosts } = useMemo(
    () => ({
      technicalPosts: posts.filter((p) => !isPersonal(p)),
      personalPosts: posts.filter((p) => isPersonal(p)),
      randomMusingPosts: posts.filter((p) => isRandomMusing(p)),
    }),
    [posts]
  );

  const counts: Record<FilterKey, number> = {
    all: posts.length,
    technical: technicalPosts.length,
    personal: personalPosts.length,
    "random-musings": randomMusingPosts.length,
  };

  const handleSelectFilter = (key: FilterKey) => {
    if (key === "all" || key === activeFilter) {
      setSearchParams({});
    } else {
      setSearchParams({ filter: key });
    }
  };

  const filteredPosts = useMemo(() => {
    switch (activeFilter) {
      case "technical":
        return technicalPosts;
      case "personal":
        return personalPosts;
      case "random-musings":
        return randomMusingPosts;
      default:
        return posts;
    }
  }, [activeFilter, posts, technicalPosts, personalPosts, randomMusingPosts]);

  return (
    <section className="w-full max-w-2xl mx-auto px-6 py-10 sm:py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-black mb-2">
          Writings
        </h1>
        <p className="text-lg font-serif italic text-neutral-600">
          Thoughts on AI, systems, and human potential.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-1.5 mb-10">
        {FILTERS.map(({ key, label }) => {
          const isSelected = activeFilter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectFilter(key)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                isSelected
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"
              }`}
            >
              <span>{label}</span>
              <span
                className={
                  isSelected ? "text-neutral-400" : "text-neutral-400/80"
                }
              >
                {counts[key]}
              </span>
              {isSelected && key !== "all" && <X className="w-3 h-3" />}
            </button>
          );
        })}
      </div>

      {activeFilter === "all" ? (
        <div className="space-y-12">
          {technicalPosts.length > 0 && (
            <div>
              <div className="flex items-baseline gap-3 mb-4">
                <h2 className="text-2xl font-bold text-black">Technical</h2>
                <span className="text-base font-serif italic text-neutral-400">
                  AI-assisted
                </span>
              </div>
              <div className="space-y-1">
                {technicalPosts.map((post) => (
                  <PostRow key={post.slug} post={post} />
                ))}
              </div>
            </div>
          )}

          {personalPosts.length > 0 && (
            <div>
              <div className="flex items-baseline gap-3 mb-4">
                <h2 className="text-2xl font-bold text-black">Personal</h2>
                <span className="text-base font-serif italic text-neutral-400">
                  Handwritten
                </span>
              </div>
              <div className="space-y-1">
                {personalPosts.map((post) => (
                  <PostRow key={post.slug} post={post} />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="text-sm text-neutral-500">No posts found.</div>
      ) : (
        <div>
          <div className="flex items-baseline gap-3 mb-4">
            <h2 className="text-2xl font-bold text-black">
              {FILTERS.find((f) => f.key === activeFilter)?.label}
            </h2>
            <span className="text-base font-serif italic text-neutral-400">
              {activeFilter === "technical" ? "AI-assisted" : "Handwritten"}
            </span>
          </div>
          <div className="space-y-1">
            {filteredPosts.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default BlogListPage;
