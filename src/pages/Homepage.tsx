import React from "react";
import ReactMarkdown from "react-markdown";
import { ArrowUpRight } from "lucide-react";
import { getHomeContent } from "@/lib/home";

const Homepage: React.FC = () => {
  const { introPrefix, roles, bio, highlightsHeading, highlights, photo } =
    getHomeContent();

  return (
    <section className="w-full max-w-2xl mx-auto px-6">
      <p className="text-black text-xl leading-tight font-light mb-16">
        <span className="text-neutral-400">{introPrefix}</span>{" "}
        {roles.map((role, index) => {
          const isLast = index === roles.length - 1;
          const isSecondToLast = index === roles.length - 2;
          return (
            <React.Fragment key={role}>
              {role}
              {isLast ? (
                <span className="text-neutral-400">.</span>
              ) : isSecondToLast ? (
                <>
                  <span className="text-neutral-400">, and</span>
                  <br />
                </>
              ) : (
                <>
                  <span className="text-neutral-400">,</span>
                  <br />
                </>
              )}
            </React.Fragment>
          );
        })}
      </p>

      <div className="text-lg space-y-14">
        <div className="space-y-5">
          <ReactMarkdown
            components={{
              p: ({ children }) => <p>{children}</p>,
              em: ({ children }) => (
                <em className="font-serif italic text-[110%] leading-none">
                  {children}
                </em>
              ),
              a: ({ href, children }) => {
                const isExternal = href?.startsWith("http");
                return (
                  <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="underline underline-offset-[3px] decoration-neutral-400 hover:decoration-black transition-colors"
                  >
                    {children}
                  </a>
                );
              },
            }}
          >
            {bio}
          </ReactMarkdown>
        </div>

        <div className="leading-snug space-y-4">
          <p className="pb-2">{highlightsHeading}</p>

          {highlights.map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="grid sm:grid-cols-[1fr_2fr] gap-y-1 -mx-3 px-3 py-2 hover:bg-neutral-100 transition-colors"
            >
              <div className="text-black font-medium">
                {project.name}{" "}
                <ArrowUpRight
                  size={18}
                  className="inline text-neutral-400"
                />
              </div>
              <div>
                <p>{project.desc}</p>
                {project.aside && (
                  <aside className="mt-0.5 text-base text-neutral-500">
                    {project.aside}
                  </aside>
                )}
              </div>
            </a>
          ))}
        </div>

        <div className="space-y-5">
          <img
            src={photo.src}
            alt={photo.alt}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Homepage;
