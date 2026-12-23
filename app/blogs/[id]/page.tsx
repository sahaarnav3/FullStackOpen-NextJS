export const instant = false;

import { notFound } from "next/navigation";
import { getBlogById } from "../../services/blogs";
import Link from "next/link";
import { increaseBlogLike } from "@/app/actions/blogs";

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await getBlogById(Number(id));

  if (!blog) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-4">
        <Link href="/blogs" className="text-blue-600 hover:underline">
          ← Back to blogs
        </Link>
      </div>
      <h2 className="mb-4 text-3xl font-bold">{blog.title}</h2>

      <div className="border-2 rounded p-5">
        <p className="text-xl mb-2">
          {" "}
          <span className="font-bold text-xl">Author:</span> {blog.author}
        </p>
        <p className="mb-2">
          <span className="font-bold text-xl">URL: </span>
          <Link href={blog.url} target="_blank" className="text-xl text-blue-600 break-all hover:underline">
            {blog.url}
          </Link>{" "}
        </p>
        <div className="flex items-center">
          <p className="text-xl mr-5"><span className="font-bold">Likes: </span> {blog.likes}</p>
          <form action={increaseBlogLike}>
            <input type="hidden" name="id" value={blog.id} />
            <button type="submit" className="border rounded px-3 py-1 hover:bg-white font-semibold cursor-pointer ">Like</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
