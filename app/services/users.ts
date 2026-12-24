import { eq } from "drizzle-orm";
import { db } from "../../db";
import { users, blogs } from "../../db/schema";

export const getUsers = async () => {
  return db.query.users.findMany();
};

export const getUserById = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
  });
};

export const getBlogsByUserId = async (userId: number) => {
    return db.query.blogs.findMany({
        where: eq(blogs.userId, userId)
    })
}

export const getUserWithBlogs = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
    with: { blogs: true }
  });
};

export const saveToken = async(username: string, token: string) => {
  const user = await getUserById(username);
  if(user)
    await db.update(users).set({ currentToken: token}).where(eq(users.username, username))
}