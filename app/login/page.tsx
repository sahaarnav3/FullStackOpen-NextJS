"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    });
    if (result?.error) setError("Invalid username or password");
    else {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h2 className="mb-4 text-3xl font-bold">Login</h2>

      <form onSubmit={handleSubmit} className="border-2 rounded p-5">
        {error && <p className="text-red-600 mb-4">{error}</p>}

        <div className="mb-4">
          <label className="font-bold text-xl block mb-1">Username</label>
          <input
            type="text"
            name="username"
            required
            className="border rounded px-2 py-1 w-full text-lg"
          />
        </div>

        <div className="mb-4">
          <label className="font-bold text-xl block mb-1">Password</label>
          <input
            type="password"
            name="password"
            required
            className="border rounded px-2 py-1 w-full text-lg"
          />
        </div>

        <button
          type="submit"
          className="border rounded px-3 py-1 hover:bg-white font-semibold cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  );
}
