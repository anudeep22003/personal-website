import React, { useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import { X } from "lucide-react";
import { getAllPosts } from "@/lib/blog";

const BlogListPage: React.FC = () => {
  const posts = getAllPosts();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTag = searchParams.get("tag");

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag, count]) => ({ tag, count }));
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (!selectedTag) return posts;
    return posts.filter((post) => post.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  const handleSelectTag = (tag: string) => {
    if (selectedTag === tag) {
      setSearchParams({});
    } else {
      setSearchParams({ tag });
    }
  };

  const handleClearTag = () => {
    setSearchParams({});
  };

  return (
    <section className="w-full max-w-2xl mx-auto px-4 m-4">
      <header className="mb-6">
        <h1 className="text-2xl font-normal lowercase tracking-tight text-neutral-900 mb-1">
          blog
        </h1>
        <p className="text-sm text-neutral-600">
          thoughts on ai, systems, and human potential
        </p>
      </header>

      {allTags.length > 0 && (
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-1.5">
            {allTags.map(({ tag, count }) => {
              const isSelected = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleSelectTag(tag)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-green-600 text-white"
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200/80 hover:text-neutral-900"
                  }`}
                >
                  <span>{tag}</span>
                  <span
                    className={
                      isSelected ? "text-green-100" : "text-neutral-400"
                    }
                  >
                    {count}
                  </span>
                  {isSelected && <X className="w-3 h-3 ml-0.5" />}
                </button>
              );
            })}

            {selectedTag && (
              <button
                type="button"
                onClick={handleClearTag}
                className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs text-neutral-500 hover:text-neutral-900 underline underline-offset-2 cursor-pointer transition-colors"
              >
                clear
              </button>
            )}
          </div>
        </div>
      )}

      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="text-center text-neutral-600 text-sm">
            No blog posts found.
          </div>
        ) : (
          filteredPosts.map((post, index) => (
            <article
              key={post.slug}
              className={`group hover:bg-neutral-50/30 rounded-lg p-3 transition-colors border border-transparent hover:border-neutral-200 ${
                index % 2 === 0 ? "bg-white" : "bg-green-500/10"
              }`}
            >
              <Link to={`/blog/${post.slug}`} className="block">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h2 className="text-base font-medium text-neutral-900 group-hover:text-green-600 transition-colors flex-1">
                    {post.title}
                  </h2>
                  <time
                    dateTime={post.publish_date}
                    className="text-xs text-neutral-400 whitespace-nowrap flex-shrink-0"
                  >
                    {new Date(post.publish_date).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      }
                    )}
                  </time>
                </div>

                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`inline-block px-2 py-0.5 rounded text-xs ${
                          selectedTag === tag
                            ? "bg-green-100 text-green-800"
                            : "bg-neutral-100 text-neutral-600"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {post.description && (
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {post.description}
                  </p>
                )}
              </Link>
            </article>
          ))
        )}
      </div>
    </section>
  );
};

export default BlogListPage;
