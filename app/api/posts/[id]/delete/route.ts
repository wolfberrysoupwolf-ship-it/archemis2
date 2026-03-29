import { supabase } from "@/lib/supabase";
import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);

  // 1. Supabase から投稿データを取得（ファイル名を知るため）
  const { data: post, error: fetchError } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  if (fetchError || !post) {
    return NextResponse.json({ error: "投稿が見つかりません" }, { status: 404 });
  }

  // 2. Supabase から削除
  const { error: deleteError } = await supabase
    .from("posts")
    .delete()
    .eq("id", id);

  if (deleteError) {
    return NextResponse.json({ error: "削除に失敗しました" }, { status: 400 });
  }

  // 3. ローカルファイル削除
  const filePath = path.join(process.cwd(), "public/uploads", post.filename);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  return NextResponse.json({ success: true });
}
