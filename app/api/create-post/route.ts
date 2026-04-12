import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const formData = await req.formData();

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const file = formData.get("file") as File | null;

  let file_url = null;

  // 画像がある場合はアップロード
  if (file) {
    const fileName = `${Date.now()}-${file.name}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("post")
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error(uploadError);
      return NextResponse.json({ error: uploadError }, { status: 500 });
    }

    // 公開URLを取得
    const { data: publicUrlData } = supabase.storage
      .from("post")
      .getPublicUrl(fileName);

    file_url = publicUrlData.publicUrl;
  }

  // DB に保存
  const { error } = await supabase.from("post").insert([
    {
      title,
      description,
      file_url,
    },
  ]);

  if (error) {
    return NextResponse.json({ error }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
