"use client";

import { createBlog } from "@/app/actions/blogs";
import { useNotification } from "@/app/component/NotificationContext";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

export default function NewBlog() {
  const [state, formAction] = useActionState(createBlog, {
    error: "",
    values: { title: "", author: "", url: "" },
    success: false,
  });

  const { showNotification } = useNotification();
  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      showNotification("Blog Created Successfully");
      router.push("/blogs");
    }
  }, [state, showNotification, router]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h2 className="mb-4 text-3xl font-bold">Create New Blog</h2>
      <form action={formAction} className="border-2 rounded p-5">
        <div className="mb-4">
          <label className="font-bold text-xl block mb-1">Title</label>
          <input
            type="text"
            name="title"
            defaultValue={state?.values.title}
            required
            className="border rounded px-2 py-1 w-full text-lg"
          />
        </div>
        <div className="mb-4">
          <label className="font-bold text-xl block mb-1">Author</label>
          <input
            type="text"
            name="author"
            defaultValue={state?.values.author}
            required
            className="border rounded px-2 py-1 w-full text-lg"
          />
        </div>
        <div className="mb-4">
          <label className="font-bold text-xl block mb-1">Url</label>
          <input
            type="text"
            name="url"
            defaultValue={state?.values.url}
            required
            className="border rounded px-2 py-1 w-full text-lg"
          />
        </div>
        <button type="submit" className="border rounded px-3 py-1 hover:bg-white font-semibold cursor-pointer">Create</button>
        {state.error && <p className="text-red-600 mt-3">{state.error}</p>}
      </form>
    </div>
  );
}
