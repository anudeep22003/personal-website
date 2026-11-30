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
        <p className="text-lg text-neutral-600">
          {slug ? "Post not found." : "No post slug provided."}
        </p>
        <div className="mt-4">
          <Link
            to="/writings"
            className="text-base text-neutral-500 hover:text-black transition-colors"
          >
            ← Writings
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="w-full max-w-2xl mx-auto px-6 py-4 sm:py-6">
      <div className="mb-8">
        <Link
          to="/writings"
          className="inline-flex items-center gap-1.5 text-base text-neutral-400 hover:text-black transition-colors"
        >
          <span>←</span>
          <span>Writings</span>
        </Link>
      </div>

      <header className="mb-10 pb-8 border-b border-neutral-200/70">
        <h1 className="text-3xl font-bold tracking-tight text-black leading-tight mb-3">
          {post.meta.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-neutral-500">
          <time dateTime={post.meta.publish_date} className="tabular-nums">
            {new Date(post.meta.publish_date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>

          {post.meta.tags.length > 0 && (
            <>
              <span className="text-neutral-300">·</span>
              <span className="text-neutral-400 text-sm">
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
        <MarkdownRenderer content={post.content} />
      </div>
    </article>
  );
};

export default BlogPostPage;
