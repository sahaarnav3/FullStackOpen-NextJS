"use server"

import { revalidatePath } from "next/cache";
import { createReadingList, deleteReadingList } from "../services/readingLists";

export const createReadingListAction = async(formData: FormData) => {
    const id = formData.get("id") as string;
    await createReadingList(Number(id));
    revalidatePath(`/blogs/${id}`);
}

export const deleteReadingListAction = async(formData: FormData) => {
    const id = formData.get("id") as string;
    await deleteReadingList(Number(id));
    revalidatePath(`/blogs/${id}`);
}