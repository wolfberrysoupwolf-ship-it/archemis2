"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

export async function createComment(formData: FormData) {
  const postId = formData.get("postId") as string;
  const content = formData.get("content") as string;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { error } = await supabase.from("comments").insert({
    post_id: postId,
    content,
  });

  if (error) {
    console.error(error);
    throw new Error("コメントの追加に失敗しました");
  }

  revalidatePath(`/posts/${postId}`);
}