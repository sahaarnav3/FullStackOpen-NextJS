import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">home</Link>
      {" | "}
      <Link href="/blogs">blogs</Link>
      {" | "}
      <Link href="/users">users</Link>
      {" | "}
      <Link href="/blogs/new">create new</Link>
    </nav>
  );
}
