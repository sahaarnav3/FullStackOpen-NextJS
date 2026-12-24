import { addBlog, getBlogs } from "@/app/services/blogs";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  const blogs = await getBlogs();
  return NextResponse.json(blogs);
};

export const POST = async (req: NextRequest) => {
  const session = await auth();
  if (!session)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { title, author, url } = body;

  if (!title || title?.length < 5)
    return NextResponse.json(
      { error: "Please give a title with a minimum length of 5 characters" },
      { status: 400 },
    );

  if (!author || author?.length < 5)
    return NextResponse.json(
      { error: "Please give an author with a minimum length of 5 characters" },
      { status: 400 },
    );

  if (!url || url?.length < 5)
    return NextResponse.json(
      { error: "Please give a url with a minimum length of 5 characters" },
      { status: 400 },
    );

  await addBlog(title, author, url);
  revalidatePath("/blogs");
  return NextResponse.json({ success: true }, { status: 201 });
};
