"use server";

import { createClient } from "@supabase/supabase-js";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const tags = (formData.get("tags") as string)
    .split(",")
    .map((t) => t.trim());
  const file = formData.get("file") as File | null;

  // Supabase クライアント（Server Action 用）
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY! // ← Server Action なので Service Role が使える
  );

  let fileUrl = null;

  // --- Storage アップロード ---
  if (file && file.size > 0) {
    const fileName = `${Date.now()}-${file.name}`;

    const { data, error } = await supabase.storage
      .from("posts")
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      console.error("Storage upload error:", error);
      throw new Error("ファイルのアップロードに失敗しました");
    }

    // 公開URLを取得
    const { data: publicUrlData } = supabase.storage
      .from("posts")
      .getPublicUrl(fileName);

    fileUrl = publicUrlData.publicUrl;
  }

  // --- DB insert ---
  const { error: insertError } = await supabase.from("posts").insert({
    title,
    description,
    tags,
    file_url: fileUrl,
  });

  if (insertError) {
    console.error("DB insert error:", insertError);
    throw new Error("投稿の保存に失敗しました");
  }

  console.log("Post created successfully");
}