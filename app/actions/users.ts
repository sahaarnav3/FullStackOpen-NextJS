"use server"

import { redirect } from "next/navigation";
import { db } from "../../db";
import { users } from "../../db/schema";
import bcrypt from "bcryptjs";


export const registerUser = async(formData: FormData) => {
    const name = (formData.get('name') as string)?.trim();
    const username = (formData.get('username') as string)?.trim();
    const password = (formData.get('password') as string)

    const passwordHash = await bcrypt.hash(password, 10);
    await db.insert(users).values({ name, username, passwordHash});
    redirect('/login');
}