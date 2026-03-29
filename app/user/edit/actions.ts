"use server";

import { createClient } from "@supabase/supabase-js";

export async function getProfile() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return { user, profile };
}

export async function updateProfile(formData: FormData) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const name = formData.get("name") as string;
  const bio = formData.get("bio") as string;
  const avatar = formData.get("avatar") as File | null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  // プロフィール更新
  await supabase
    .from("profiles")
    .update({
      name,
      bio,
    })
    .eq("id", user.id);

  // アバター画像があればアップロード
  if (avatar && avatar.size > 0) {
    const arrayBuffer = await avatar.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const filePath = `avatars/${user.id}`;

    await supabase.storage
      .from("avatars")
      .upload(filePath, buffer, { upsert: true });

    const { data: urlData } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);

    await supabase
      .from("profiles")
      .update({ avatar_url: urlData.publicUrl })
      .eq("id", user.id);
  }
}