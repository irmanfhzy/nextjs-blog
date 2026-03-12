import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="px-4 py-4 bg-indigo-950 text-white">
      <ul className="flex gap-3">
        <li>
          <Link
            href="/"
            className="hover:text-blue-300 hover:scale-110 transition inline-block"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/blog"
            className="hover:text-blue-300 hover:scale-110 transition inline-block"
          >
            Blog
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:text-blue-300 hover:scale-110 transition inline-block"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className="hover:text-blue-300 hover:scale-110 transition inline-block"
            prefetch={false}
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
