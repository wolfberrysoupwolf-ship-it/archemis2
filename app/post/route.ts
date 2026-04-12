import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const title = formData.get("title") as string;
    const file = formData.get("file") as File | null;

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    let file_url = null;

    // ファイルがある場合のみアップロード
    if (file) {
      const fileName = `${Date.now()}-${file.name}`;

      const { error: uploadError } = await supabase.storage
        .from("post") // ← バケット名は「post（単数）」
        .upload(fileName, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        console.error(uploadError);
        return NextResponse.json({ error: "upload_failed" }, { status: 500 });
      }

      file_url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/post/${fileName}`;
    }

    // DB に保存
    const { error: insertError } = await supabase.from("post").insert({
      title,
      file_url,
    });

    if (insertError) {
      console.error(insertError);
      return NextResponse.json({ error: "db_failed" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
