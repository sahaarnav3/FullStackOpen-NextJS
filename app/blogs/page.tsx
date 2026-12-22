export const instant = false;

import Link from "next/link";
import { getBlogs } from "../services/blogs";

export default async function Blogs({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  let blogs = await getBlogs();
  if (filter)
    blogs = blogs.filter((blog) =>
      blog.title.toLowerCase().includes(filter.toLowerCase()),
    );

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Blogs</h2>
      <form action="/blogs" className="mb-4">
        <input type="text" name="filter" defaultValue={filter} className="border rounded mr-3 p-1" />
        <button type="submit" className="border hover:bg-blue-200 px-3 py-1 rounded text-sm">search</button>
      </form>
      <ul className="space-y-2">
        {blogs.map((blog) => (
          <li key={blog.id} className="border rounded p-3 hover:bg-gray-50">
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> - {blog.author}{" "}
            <a
              href={blog.url}
              target="_blank"
              className="text-blue-600 hover:underline"
            >
              link
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
