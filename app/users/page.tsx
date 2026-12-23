export const instant = false;

import Link from "next/link";
import { getUsers } from "../services/users";

export default async function Users() {
  const users = await getUsers();
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h2 className="mb-4 text-3xl font-bold">Users</h2>

      <ul className="space-y-3">
        {users.map((user) => (
          <li key={user.id} className="border-2 rounded p-4">
            <Link
              href={`/users/${user.username}`}
              className="text-xl text-blue-600 hover:underline"
            >
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
