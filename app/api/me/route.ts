import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest) => {
  const authorization = req.headers.get("authorization");
  let currentToken;
  if (authorization?.startsWith("Bearer"))
    currentToken = authorization.substring(7);
  else
    return NextResponse.json(
      {
        error:
          "Please give a proper authorization header in this format - Bearer ${token}",
      },
      { status: 400 },
    );
  const user = await db.query.users.findFirst({
    where: eq(users.currentToken, currentToken),
    with: {
      blogs: {
        columns: {
          author: true,
          title: true,
          url: true,
        },
      },
    },
    columns: {
      passwordHash: false,
      currentToken: false,
    },
  });
  if (!user) return NextResponse.json(
    { error: "Entered token is not valid."},
    { status: 401 }
  );

  return NextResponse.json(user);
};
