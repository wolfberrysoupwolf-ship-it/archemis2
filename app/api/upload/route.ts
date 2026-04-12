import { createClient } from "@supabase/supabase-js";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "50mb", // ← スマホでも安定するサイズ
    },
  },
};

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return Response.json({ error: "ファイルがありません" }, { status: 400 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const arrayBuffer = await file.arrayBuffer();
  const buffer = new Uint8Array(arrayBuffer);

  const filePath = `uploads/${Date.now()}-${file.name}`;

  const { error } = await supabase.storage
    .from("post")
    .upload(filePath, buffer, {
      contentType: file.type,
    });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  const { data } = supabase.storage.from("post").getPublicUrl(filePath);

  return Response.json({ url: data.publicUrl });
}