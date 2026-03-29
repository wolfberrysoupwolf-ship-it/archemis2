"use server";

import { createClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;

  const rawTags = formData.get("tags") as string | null;
  const tags = rawTags
    ? rawTags.split(",").map((t) => t.trim())
    : [];

  const file = formData.get("file") as File | null;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  let fileUrl = null;

  if (file && file.size > 0) {
    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("posts")
      .upload(fileName, file);

    if (error) throw new Error("ファイルのアップロードに失敗しました");

    const { data: publicUrlData } = supabase.storage
      .from("posts")
      .getPublicUrl(fileName);

    fileUrl = publicUrlData.publicUrl;
  }

  const { error: insertError } = await supabase.from("posts").insert({
    title,
    description,
    tags,
    file_url: fileUrl,
  });

  if (insertError) throw new Error("投稿の保存に失敗しました");

  redirect("/complete");
}