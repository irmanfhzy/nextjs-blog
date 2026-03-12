import Link from "next/link";
import Heading from "@/components/Heading";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/post";

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <>
      <Heading>Blog</Heading>
      <h2 className="text-2xl mb-3">List of posts</h2>

      {posts.map(({ title, href, image, description, date, author }, index) => (
        <PostCard
          key={index}
          title={title}
          href={href}
          image={image}
          description={description}
          date={date}
          author={author}
        />
      ))}
    </>
  );
}
