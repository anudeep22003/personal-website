/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { cn } from "@/lib/utils";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

// Mermaid diagram component
const MermaidDiagram: React.FC<{ chart: string }> = ({ chart }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const renderMermaid = async () => {
      if (!containerRef.current) return;

      try {
        // Dynamically import mermaid to avoid SSR issues
        const mermaid = await import("mermaid");

        // Initialize mermaid
        mermaid.default.initialize({
          startOnLoad: false,
          theme: "default",
          securityLevel: "loose",
          fontFamily: "monospace",
        });

        // Clear previous content
        containerRef.current.innerHTML = "";

        // Render the diagram
        const { svg } = await mermaid.default.render(
          `mermaid-${Math.random().toString(36).substr(2, 9)}`,
          chart
        );

        containerRef.current.innerHTML = svg;
      } catch (error) {
        console.error("Error rendering Mermaid diagram:", error);
        containerRef.current.innerHTML = `
          <div class="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p class="text-red-700 text-sm">Error rendering diagram</p>
            <pre class="mt-2 text-xs text-red-600 overflow-auto">${chart}</pre>
          </div>
        `;
      }
    };

    renderMermaid();
  }, [chart]);

  return (
    <div className="my-6 rounded-lg border border-neutral-200/60 overflow-hidden shadow-sm">
      <div className="bg-neutral-100/50 px-4 py-2 border-b border-neutral-200/40">
        <span className="text-xs font-medium text-neutral-600 uppercase tracking-wide">
          Mermaid Diagram
        </span>
      </div>
      <div className="p-4 bg-white">
        <div ref={containerRef} className="flex justify-center" />
      </div>
    </div>
  );
};

// Custom components for enhanced markdown rendering
const components = {
  // Enhanced code blocks with syntax highlighting and Mermaid support
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  code({ node, inline, className, children, ...props }: any) {
    const match = /language-(\w+)/.exec(className || "");
    const language = match ? match[1] : "";

    if (!inline && language === "mermaid") {
      return (
        <MermaidDiagram chart={String(children).replace(/\n$/, "")} />
      );
    }

    if (!inline && language) {
      return (
        <div className="my-6 rounded-lg border border-neutral-200/60 overflow-hidden shadow-sm">
          <div className="bg-neutral-100/50 px-4 py-2 border-b border-neutral-200/40">
            <span className="text-xs font-medium text-neutral-600 uppercase tracking-wide">
              {language}
            </span>
          </div>
          <SyntaxHighlighter
            style={oneDark}
            language={language}
            PreTag="div"
            customStyle={{
              margin: 0,
              padding: "1rem",
              background: "#1e1e1e",
              fontSize: "0.875rem",
              lineHeight: "1.5",
            }}
            {...props}
          >
            {String(children).replace(/\n$/, "")}
          </SyntaxHighlighter>
        </div>
      );
    }

    // Inline code
    return (
      <code
        className="bg-neutral-100 text-neutral-800 px-1.5 py-0.5 rounded text-sm font-mono"
        {...props}
      >
        {children}
      </code>
    );
  },

  // Enhanced tables
  table({ children }: any) {
    return (
      <div className="my-8 overflow-hidden rounded-lg border border-neutral-200/60 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full divide-y divide-neutral-200/60">
            {children}
          </table>
        </div>
      </div>
    );
  },

  thead({ children }: any) {
    return <thead className="bg-neutral-50/80">{children}</thead>;
  },

  th({ children }: any) {
    return (
      <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider">
        {children}
      </th>
    );
  },

  td({ children }: any) {
    return (
      <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900 border-t border-neutral-200/40">
        {children}
      </td>
    );
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  tr({ children }: any) {
    return (
      <tr className="hover:bg-neutral-50/50 transition-colors">
        {children}
      </tr>
    );
  },

  // Enhanced headings with better spacing
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h1({ children }: any) {
    return (
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black mt-12 mb-5 first:mt-0">
        {children}
      </h1>
    );
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h2({ children }: any) {
    return (
      <h2 className="text-2xl font-bold tracking-tight text-black mt-12 mb-4">
        {children}
      </h2>
    );
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h3({ children }: any) {
    return (
      <h3 className="text-xl font-semibold tracking-tight text-black mt-9 mb-3">
        {children}
      </h3>
    );
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h4({ children }: any) {
    return (
      <h4 className="text-lg font-semibold text-black mt-7 mb-2">
        {children}
      </h4>
    );
  },

  // Minimal blockquotes
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blockquote({ children }: any) {
    return (
      <blockquote className="my-6 border-l-2 border-neutral-300 pl-5 text-neutral-600 font-serif italic">
        {children}
      </blockquote>
    );
  },

  // Enhanced paragraphs
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  p({ children }: any) {
    return (
      <p className="text-lg text-neutral-800 leading-relaxed mb-5 last:mb-0">
        {children}
      </p>
    );
  },

  // Newsreader italic emphasis matching homepage
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  em({ children }: any) {
    return (
      <em className="font-serif italic text-[110%] leading-none">
        {children}
      </em>
    );
  },

  // Enhanced lists
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ul({ children }: any) {
    return (
      <ul className="list-disc list-outside space-y-2 my-5 text-lg text-neutral-800 pl-6">
        {children}
      </ul>
    );
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ol({ children }: any) {
    return (
      <ol className="list-decimal list-outside space-y-2 my-5 text-lg text-neutral-800 pl-6">
        {children}
      </ol>
    );
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  li({ children }: any) {
    return <li className="leading-relaxed">{children}</li>;
  },

  // Minimal monochrome links
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  a({ href, children }: any) {
    const isExternal = href?.startsWith("http");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="text-black underline underline-offset-[3px] decoration-neutral-400 hover:decoration-black transition-colors"
      >
        {children}
      </a>
    );
  },

  // Clean unboxed images with captions
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  img({ src, alt, title }: any) {
    return (
      <figure className="my-8">
        <img
          src={src}
          alt={alt}
          title={title}
          className="w-full h-auto"
          loading="lazy"
        />
        {(alt || title) && (
          <figcaption className="text-center text-base font-serif italic text-neutral-500 mt-2">
            {title || alt}
          </figcaption>
        )}
      </figure>
    );
  },

  // Horizontal rule
  hr() {
    return <hr className="my-8 border-neutral-200/60" />;
  },

  // Custom callout support (if using specific syntax)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  div({ className, children, ...props }: any) {
    // Support for callout divs with specific classes
    if (className?.includes("callout")) {
      const type = className.includes("warning")
        ? "warning"
        : className.includes("info")
        ? "info"
        : className.includes("success")
        ? "success"
        : "note";

      const styles = {
        note: "border-blue-300 bg-blue-50/50 text-blue-900",
        info: "border-blue-300 bg-blue-50/50 text-blue-900",
        warning: "border-yellow-300 bg-yellow-50/50 text-yellow-900",
        success: "border-green-300 bg-green-50/50 text-green-900",
      };

      return (
        <div
          className={cn(
            "my-6 border-l-4 p-4 rounded-r-lg",
            styles[type]
          )}
        >
          {children}
        </div>
      );
    }

    return (
      <div className={className} {...props}>
        {children}
      </div>
    );
  },
};

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  className,
}) => {
  return (
    <div className={cn("prose-custom", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
