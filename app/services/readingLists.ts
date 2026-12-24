import { and, eq } from "drizzle-orm";
import { db } from "../../db";
import { readingLists } from "../../db/schema";
import { getCurrentUser } from "./session";

export const createReadingList = async (blogId: number) => {
  const user = await getCurrentUser();
  if (!user) throw new Error("Not Logged In");
  await db.insert(readingLists).values({ userId: user.id, blogId, read: false})
};

export const getReadingList = async (blogId: number) => {
    const user = await getCurrentUser();
    if (!user) throw new Error("Not Logged In");
    
    return db.query.readingLists.findFirst({
        where: and(
            eq(readingLists.blogId, blogId),
            eq(readingLists.userId, user.id),
        )
    })
}

export const deleteReadingList = async (blogId: number) => {
  const user = await getCurrentUser();
  if (!user) throw new Error("Not Logged In");

  await db
    .delete(readingLists)
    .where(
      and(
        eq(readingLists.blogId, blogId),
        eq(readingLists.userId, user.id)
      )
    );
};

