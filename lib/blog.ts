import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkRehype from "remark-rehype";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";

const postsDirectory = path.join(process.cwd(), "content/blog");

// Module-level cache for parsed posts
const postCache: Record<string, { data: Record<string, unknown>; content: string }> = {};

export interface PostItem {
  slug?: string;
  content?: string;
  title?: string;
  date?: string;
  excerpt?: string;
  author?: string;
  [key: string]: string | undefined;
}

/**
 * Clears the post cache. Primarily used for testing.
 */
export function clearPostCache() {
  for (const key in postCache) {
    delete postCache[key];
  }
}

export function getPostSlugs() {
  try {
    if (!fs.existsSync(postsDirectory)) {
      return [];
    }
    return fs.readdirSync(postsDirectory).filter((file) => file.endsWith(".md"));
  } catch (error) {
    console.error("Error reading post slugs:", error);
    return [];
  }
}

export function getPostBySlug(slug: string, fields: string[] = []): PostItem {
  const realSlug = slug.replace(/\.md$/, "");
  const resolvedDir = path.resolve(postsDirectory);
  const fullPath = path.resolve(postsDirectory, `${realSlug}.md`);

  try {
    // Security check: ensure the resolved path is strictly within the postsDirectory
    if (!fullPath.startsWith(resolvedDir + path.sep) || !fs.existsSync(fullPath)) {
      return {};
    }

    let data: Record<string, unknown>;
    let content: string;
    if (postCache[realSlug]) {
      ({ data, content } = postCache[realSlug]);
    } else {
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const parsed = matter(fileContents);
      data = parsed.data;
      content = parsed.content;
      postCache[realSlug] = { data, content };
    }

    const items: PostItem = {};

    // Ensure only the minimal needed data is exposed
    fields.forEach((field) => {
      if (field === "slug") {
        items[field] = realSlug;
      }
      if (field === "content") {
        items[field] = content;
      }

      if (typeof data[field] !== "undefined") {
        const value = data[field];
        if (value instanceof Date) {
          items[field] = value.toISOString().slice(0, 10);
        } else if (typeof value === "string") {
          items[field] = value;
        } else if (value !== null) {
          items[field] = String(value);
        }
      }
    });

    return items;
  } catch (error) {
    console.error(`Error reading post by slug (${slug}):`, error);
    return {};
  }
}

export function getAllPosts(fields: string[] = []): PostItem[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug, [...fields, "date"]))
    .filter((post) => Boolean(post && post.date)) // ensure post and date exist before sorting
    // sort posts by date in descending order
    .sort(
      (post1, post2) =>
        new Date(post2.date ?? 0).getTime() - new Date(post1.date ?? 0).getTime()
    );
  return posts;
}

export async function markdownToHtml(markdown: string) {
  const result = await remark()
    .use(remarkRehype)
    .use(rehypeSanitize)
    .use(rehypeStringify)
    .process(markdown);
  return result.toString();
}
