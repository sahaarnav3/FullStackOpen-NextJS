"use client"

import { createBlog } from "@/app/actions/blogs";
import { useActionState, useState } from "react";

export default function NewBlog() {
  const [state, formAction] = useActionState(createBlog, { error: "",});
  const [ author, setAuthor ] = useState("");
  const [ title, setTitle ] = useState("");
  const [ url, setUrl ] = useState("");
  return (
    <div>
      <h2>Create New Blog</h2>
      <form action={formAction}>
        <div>
          <label>Title {" "}</label>
          <input type="text" name="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label>Author {" "}</label>
          <input type="text" name="author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
        </div>
        <div>
          <label>Url {" "}</label>
          <input type="text" name="url" value={url} onChange={(e) => setUrl(e.target.value)} required />
        </div>
        <button type="submit">Create</button>
        {state.error && <p style={{ color: "red" }}>{state.error}</p> }
      </form>
    </div>
  );
}
