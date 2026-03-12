import Image from "next/image";
import Link from "next/link";

export default function PostCard({
  title,
  href,
  image,
  description,
  date,
  author,
}) {
  return (
    <Link href={href}>
      <div className="flex flex-wrap">
        <div className="w-full mb-2 flex-shrink-0 flex-grow-0 basis-auto md:w-2/12 md:mb-0">
          <div className="mb-6 relative overflow-hidden rounded-lg bg-cover bg-no-repeat shadow-lg">
            <Image
              src={image}
              alt={title}
              className="w-full"
              width={640}
              height={360}
            />
            <Link href={href}>
              <div className="absolute inset-0 h-full w-full overflow-hidden opacity-0 bg-fixed transition duration-300 ease-in-out hover:opacity-100 bg-[hsla(0,0%,98%,0.2)]"></div>
            </Link>
          </div>
        </div>

        <div className="basis-auto shrink-0 grow-0 mb-6 mr-auto px-3 md:mb-0 md:w-9/12 xl:w-7/12">
          <h5 className="text-lg font-bold">{title}</h5>
          <p className=" mb-3 text-gray-800">
            <small>
              Published <u>{date}</u> by <a href="!#">{author}</a>
            </small>
          </p>
          <p className="text-gray-800 font-playfairDisplay">{description}</p>
        </div>
      </div>
    </Link>
  );
}
