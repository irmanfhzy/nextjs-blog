import { readFile, readdir } from "node:fs/promises";
import { marked } from "marked";
import matter from "gray-matter";

export async function getPost(slug) {
  const text = await readFile(`./content/blog/${slug}.md`, "utf-8");
  const {
    content,
    data: { title, description, image, date, author },
  } = matter(text);
  const body = marked(content);
  return {
    title,
    href: `/blog/${slug}`,
    description,
    image,
    date,
    author,
    body,
  };
}

export async function getAllPosts() {
  const slugs = await getSlugs();

  const posts = [];

  for (const slug of slugs) {
    const post = await getPost(slug);
    console.log(post);
    posts.push(post);
  }

  return posts;
}

export async function getSlugs() {
  const files = await readdir("./content/blog");
  return files
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.slice(0, -".md".length));
}
