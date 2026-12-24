import { eq } from "drizzle-orm";
import { db } from "../../db";
import { blogs } from "../../db/schema";
import { getCurrentUser } from "./session";

export const getBlogs = async () => {
  // return await db.query.blogs.findMany();
  try {
    return await db.query.blogs.findMany();
  } catch (err) {
    console.error("getBlogs error-------------:", err);
    throw err; // or inspect what `err` actually contains
  }
};

export const getBlogById = async (id: number) => {
  return await db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  });
};

export const increaseLikeCount = async (id: number) => {
  const blog = await getBlogById(id);
  if (blog)
    await db
      .update(blogs)
      .set({ likes: blog.likes + 1 })
      .where(eq(blogs.id, id));
};

export const addBlog = async (title: string, author: string, url: string) => {
  const user = await getCurrentUser();
  if(!user)
    throw new Error("Not Logged In")
  // if (!user) throw new Error("Cannot add a blog without an existing user");
  const [newBlog] = await db.insert(blogs).values({ title, author, url, userId: user.id }).returning();
  return newBlog;
};
