import fm from "front-matter";
import homeRaw from "@/content/home.md?raw";
import type { HomeContent, HomeHighlight, HomePhoto } from "@/types";

interface RawHomeFrontmatter {
  intro_prefix?: unknown;
  roles?: unknown;
  highlights_heading?: unknown;
  highlights?: unknown;
  photo?: unknown;
}

function assertNonEmptyString(value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`home.md: "${field}" must be a non-empty string`);
  }
  return value;
}

function parseRoles(value: unknown): string[] {
  if (
    !Array.isArray(value) ||
    value.length === 0 ||
    !value.every((item) => typeof item === "string" && item.trim().length > 0)
  ) {
    throw new Error(`home.md: "roles" must be a non-empty list of strings`);
  }
  return value;
}

function parseHighlights(value: unknown): HomeHighlight[] {
  if (!Array.isArray(value)) {
    throw new Error(`home.md: "highlights" must be a list`);
  }
  return value.map((item, idx) => {
    if (typeof item !== "object" || item === null) {
      throw new Error(`home.md: highlights[${idx}] must be an object`);
    }
    const record = item as Record<string, unknown>;
    const name = assertNonEmptyString(record.name, `highlights[${idx}].name`);
    const desc = assertNonEmptyString(record.desc, `highlights[${idx}].desc`);
    const href = assertNonEmptyString(record.href, `highlights[${idx}].href`);
    const aside =
      record.aside === undefined
        ? undefined
        : assertNonEmptyString(record.aside, `highlights[${idx}].aside`);
    return { name, desc, aside, href };
  });
}

function parsePhoto(value: unknown): HomePhoto {
  if (typeof value !== "object" || value === null) {
    throw new Error(`home.md: "photo" must be an object with src and alt`);
  }
  const record = value as Record<string, unknown>;
  return {
    src: assertNonEmptyString(record.src, "photo.src"),
    alt: assertNonEmptyString(record.alt, "photo.alt"),
  };
}

function loadHomeContent(): HomeContent {
  const { attributes, body } = fm<RawHomeFrontmatter>(homeRaw);
  const bio = body.trim();
  if (!bio) {
    throw new Error(`home.md: markdown body (bio) must not be empty`);
  }

  return {
    introPrefix: assertNonEmptyString(attributes.intro_prefix, "intro_prefix"),
    roles: parseRoles(attributes.roles),
    bio,
    highlightsHeading: assertNonEmptyString(
      attributes.highlights_heading,
      "highlights_heading"
    ),
    highlights: parseHighlights(attributes.highlights),
    photo: parsePhoto(attributes.photo),
  };
}

const HOME_CONTENT: HomeContent = loadHomeContent();

export function getHomeContent(): HomeContent {
  return HOME_CONTENT;
}
