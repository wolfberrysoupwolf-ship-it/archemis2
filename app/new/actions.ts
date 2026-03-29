"use server";

import { createClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const file = formData.get("file") as File | null;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const tagsRaw = formData.get("tags") as string;
  const tags = tagsRaw.split(",").map(t => t.trim());

  if (!file) {
    throw new Error("ファイルが受け取れていません");
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const fileName = `${Date.now()}-${file.name}`;

  const { error: uploadError } = await supabase.storage
    .from("post")
    .upload(fileName, file);

  if (uploadError) {
    console.error(uploadError);
    throw new Error("ファイルのアップロードに失敗しました");
  }

  const { data: publicUrlData } = supabase.storage
    .from("post")
    .getPublicUrl(fileName);

  // ⭐⭐⭐ 一覧に複数表示されるために必要な部分 ⭐⭐⭐
  const { error: insertError } = await supabase.from("post").insert({
    title,
    description,
    file_url: publicUrlData.publicUrl,
    tags,
  });

  if (insertError) {
    console.error(insertError);
    throw new Error("投稿の保存に失敗しました");
  }

  redirect("/complete");
}