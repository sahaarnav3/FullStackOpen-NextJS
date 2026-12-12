export const instant = false;

import { notFound } from "next/navigation";
import { getBlogsByUserId, getUserById } from "@/app/services/users";
import Link from "next/link";

const UserPage = async ({ params }: { params: Promise<{ username: string }> }) => {
  const { username } = await params;
  const user = await getUserById(username);
  if (!user) return notFound();
  const blogs = await getBlogsByUserId(user.id);


  return (
    <div>
      <h2>{user.name}</h2>
      <p>Username: <strong>{user.username}</strong></p>
      <h3>Blogs</h3>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> - {blog.author}{" "}
            <a href={blog.url} target="_blank">
              link
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
};

export default UserPage;
