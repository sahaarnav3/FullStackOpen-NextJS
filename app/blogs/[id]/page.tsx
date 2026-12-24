export const instant = false;

import { notFound } from "next/navigation";
import { getBlogById } from "../../services/blogs";
import Link from "next/link";
import { increaseBlogLike } from "@/app/actions/blogs";
import { getReadingList } from "@/app/services/readingLists";
import { createReadingListAction, deleteReadingListAction } from "@/app/actions/readingLists";

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await getBlogById(Number(id));

  if (!blog) notFound();
  const readingListDetails = await getReadingList(blog.id);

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
          <Link
            href={blog.url}
            target="_blank"
            className="text-xl text-blue-600 break-all hover:underline"
          >
            {blog.url}
          </Link>{" "}
        </p>
        <div className="flex items-center">
          <p className="text-xl mr-5">
            <span className="font-bold">Likes: </span> {blog.likes}
          </p>
          <form action={increaseBlogLike}>
            <input type="hidden" name="id" value={blog.id} />
            <button
              type="submit"
              className="border me-3 rounded px-3 py-1 bg-blue-600 text-white hover:bg-blue-700 font-semibold cursor-pointer "
            >
              Like
            </button>
            {readingListDetails ? (
              <button className="border me-3 rounded px-3 py-1 bg-red-600 text-white hover:bg-red-700 font-semibold cursor-pointer"
               type="submit"
               formAction={deleteReadingListAction}
              >
                Remove from reading list
              </button>
            ) : (
              <button
                className="border me-3 rounded px-3 py-1 bg-green-600 text-white hover:bg-green-700 font-semibold cursor-pointer"
                type="submit"
                formAction={createReadingListAction}
              >
                Add to reading list
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
