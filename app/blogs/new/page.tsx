"use client"

import { createBlog } from "@/app/actions/blogs";
import { useActionState } from "react";

export default function NewBlog() {
  const [state, formAction] = useActionState(createBlog, { error: "", values: {title: "", author: "", url: ""}});
  return (
    <div>
      <h2>Create New Blog</h2>
      <form action={formAction}>
        <div>
          <label>Title {" "}</label>
          <input type="text" name="title" defaultValue={state?.values.title} required />
        </div>
        <div>
          <label>Author {" "}</label>
          <input type="text" name="author" defaultValue={state?.values.author} required />
        </div>
        <div>
          <label>Url {" "}</label>
          <input type="text" name="url" defaultValue={state?.values.url} required />
        </div>
        <button type="submit">Create</button>
        {state.error && <p style={{ color: "red" }}>{state.error}</p> }
      </form>
    </div>
  );
}
