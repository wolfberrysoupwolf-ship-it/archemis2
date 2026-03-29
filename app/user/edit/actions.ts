"use server";

import { cookies } from "next/headers";
import { createServerClient } from "@supabase/auth-helpers-nextjs";

export async function updateProfile(formData: FormData) {
  const name = formData.get("name") as string;
  const bio = formData.get("bio") as string;
  const avatar = formData.get("avatar") as File | null;

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies }
  );

  // ログインユーザー
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("ログインが必要です");

  let avatarUrl = null;

  // アバターアップロード
  if (avatar && avatar.size > 0) {
    const fileName = `avatars/${user.id}-${Date.now()}`;

    const { error: uploadError } = await supabase.storage
      .from("profiles")
      .upload(fileName, avatar, { upsert: true });

    if (uploadError) throw new Error("アバターのアップロードに失敗しました");

    const { data } = supabase.storage.from("profiles").getPublicUrl(fileName);
    avatarUrl = data.publicUrl;
  }

  // プロフィール更新
  const { error } = await supabase
    .from("profiles")
    .update({
      name,
      bio,
      ...(avatarUrl && { avatar_url: avatarUrl }),
    })
    .eq("id", user.id);

  if (error) throw new Error("プロフィール更新に失敗しました");
}