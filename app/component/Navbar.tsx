"use client";

import { useSession, signOut } from "next-auth/react";
import NavLink from "./NavLink";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex items-center gap-4">
      <NavLink href="/"><span className="font-bold text-2xl ">home</span></NavLink>
      <div className="ml-auto flex items-center gap-4">
        <NavLink href="/blogs">blogs</NavLink>
        {" | "}
        <NavLink href="/users">users</NavLink>
        {" | "}
        {session ? (
          <>
            <NavLink href="/blogs/new">create new</NavLink>
            {" | "}
            <NavLink href="/me">
              <em className="text-white">me</em>
            </NavLink>
            <button
              onClick={() => signOut()}
              className="bg-red-700 hover:bg-red-800 px-3 py-1 rounded text-sm"
            >
              logout
            </button>
          </>
        ) : (
          <>
            <NavLink href="/login">login</NavLink>
            {" | "}
            <NavLink href="/register">register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
