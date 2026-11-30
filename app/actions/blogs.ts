"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { addBlog, increaseLikeCount } from "../services/blogs";

export const createBlog = async (formData: FormData) => {
  const title = formData.get("title") as string;
  const author = formData.get("author") as string;
  const url = formData.get("url") as string;
  await addBlog(title, author, url);

  revalidatePath("/blogs");
  redirect("/blogs");
};

export const increaseBlogLike = async (formData: FormData) => {
  const id = formData.get("id") as string;
  await increaseLikeCount(Number(id));
  revalidatePath("/blogs");
  revalidatePath(`/blogs/${id}`);
}