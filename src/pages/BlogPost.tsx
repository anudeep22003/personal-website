import React from "react";
import { useParams, Link } from "react-router";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { getPostBySlug } from "@/lib/blog";

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <section className="w-full max-w-2xl mx-auto px-6 py-12">
        <p className="text-sm text-neutral-600">
          {slug ? "Post not found." : "No post slug provided."}
        </p>
        <div className="mt-4">
          <Link
            to="/blog"
            className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            ← back to writing
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="w-full max-w-2xl mx-auto px-6 py-10 sm:py-12">
      <div className="mb-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-neutral-900 transition-colors"
        >
          <span>←</span>
          <span>Writing</span>
        </Link>
      </div>

      <header className="mb-8 pb-8 border-b border-neutral-100">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 leading-tight mb-3">
          {post.meta.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-400">
          <time dateTime={post.meta.publish_date} className="tabular-nums">
            {new Date(post.meta.publish_date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>

          {post.meta.tags.length > 0 && (
            <>
              <span>·</span>
              <span className="text-neutral-400">
                {post.meta.tags.join(", ")}
              </span>
            </>
          )}
        </div>

        {post.meta.description && (
          <p className="mt-4 text-lg leading-snug font-serif italic text-neutral-600">
            {post.meta.description}
          </p>
        )}
      </header>

      <div className="max-w-none">
        <MarkdownRenderer content={post.content} className="space-y-5" />
      </div>
    </article>
  );
};

export default BlogPostPage;
