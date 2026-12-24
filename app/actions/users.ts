"use server";

import { redirect } from "next/navigation";
import { db } from "../../db";
import { users } from "../../db/schema";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { saveToken } from "../services/users";

export const registerUser = async (
  prevState: { error: string },
  formData: FormData,
) => {
  const name = (formData.get("name") as string)?.trim();
  const username = (formData.get("username") as string)?.trim();
  const password = formData.get("password") as string;
  const passwordConfirm = formData.get("passwordConfirm") as string;

  if (!username || username?.length < 4)
    return {
      error: "Please enter an username at least 4 characters long.",
      values: { name, username, password, passwordConfirm },
    };
  if (!password || password?.length < 4)
    return {
      error: "Please enter a password at least 4 characters long.",
      values: { name, username, password, passwordConfirm },
    };
  if (!passwordConfirm || passwordConfirm !== password)
    return {
      error: "Confirm Password is not matching Password",
      values: { name, username, password, passwordConfirm },
    };

  const passwordHash = await bcrypt.hash(password, 10);
  try {
    const user = await db.query.users.findFirst({
      where: eq(users.username, username),
    });
    if (user)
      return {
        error: "Username already exists. Please try again with new username.",
        values: { name, username, password, passwordConfirm },
      };
    await db.insert(users).values({ name, username, passwordHash });
  } catch (error) {
    console.log("catched error", error);
  }
  revalidatePath("/users");
  redirect("/login");
};

export const generateAndSaveToken = async(
  formData: FormData,
) => {
  const username = (formData.get('username') as string).trim();
  const newToken = crypto.randomUUID();
  try {
    await saveToken(username, newToken)
  } catch (error) {
    console.log("catched error", error);
  }
  revalidatePath('/me');
}