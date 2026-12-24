"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { addBlog, increaseLikeCount } from "../services/blogs";
import { auth } from "@/auth";
import { createReadingList } from "../services/readingLists";

export const createBlog = async (prevState: {error: string}, formData: FormData) => {
  const session = await auth();
  if(!session)
    redirect("/login")

  const title = formData.get("title") as string;
  const author = formData.get("author") as string;
  const url = formData.get("url") as string;
  if(!title || title?.length < 5)
    return { error: "Please give a title with a minimum length of 5 characters", values: {title, author, url}, success: false}
  if(!author || author?.length < 5)
    return { error: "Please give an author with a minimum length of 5 characters", values: {title, author, url}, success: false}
  if(!url || url?.length < 5)
    return { error: "Please give a url with a minimum length of 5 characters", values: {title, author, url}, success: false}

  const blogDetails = await addBlog(title, author, url);
  await createReadingList(blogDetails.id);
  revalidatePath("/blogs");
  return { error: "", values: {title, author, url}, success: true}
};

export const increaseBlogLike = async (formData: FormData) => {
  const id = formData.get("id") as string;
  await increaseLikeCount(Number(id));
  revalidatePath("/blogs");
  revalidatePath(`/blogs/${id}`);
}