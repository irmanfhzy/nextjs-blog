import Heading from "@/components/Heading";
import ShareLinkButton from "@/components/ShareLinkButton";
import { getPost, getSlugs } from "@/lib/post";

export async function generateStaticParams() {
  const slugs = await getSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { title, description } = await getPost(slug);
  return {
    title: title,
    description: description,
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const { title, image, date, author, body } = await getPost(slug);

  return (
    <>
      <Heading>{title}</Heading>
      <div className="flex mb-3 gap-3 items-baseline">
        <p className="mb-4 text-sm italic">
          {date} by {author}
        </p>
        <ShareLinkButton />
      </div>
      <img
        src={image}
        alt={title}
        className="w-[640px] h-[360px] mb-2 rounded-3xl"
      />
      <article
        dangerouslySetInnerHTML={{ __html: body }}
        className="prose max-w-screen-sm"
      />
    </>
  );
}
