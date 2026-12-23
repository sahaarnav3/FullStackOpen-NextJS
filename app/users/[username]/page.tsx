export const instant = false;

import { notFound } from "next/navigation";
import { getUserWithBlogs } from "@/app/services/users";
import Link from "next/link";

const UserPage = async ({
  params,
}: {
  params: Promise<{ username: string }>;
}) => {
  const { username } = await params;
  const user = await getUserWithBlogs(username);
  if (!user) return notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h2 className="mb-2 text-3xl font-bold">{user.name}</h2>
      <p className="mb-6 text-xl">
        Username: <strong>{user.username}</strong>
      </p>

      <h3 className="mb-3 text-2xl font-bold">Blogs</h3>
      <ul className="space-y-3">
        {user.blogs.map((blog) => (
          <li key={blog.id} className="border-2 rounded p-4 text-lg">
            <Link
              href={`/blogs/${blog.id}`}
              className="font-semibold hover:underline"
            >
              {blog.title}
            </Link>{" "}
            - {blog.author}{" "}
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
};

export default UserPage;
