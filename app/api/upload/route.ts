import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.json();
  const { title, description, tags, filename } = body;

  const { data, error } = await supabase
    .from("posts")
    .insert([{ title, description, tags, filename }])
    .select();

  if (error) {
    return new Response(JSON.stringify({ error }), { status: 400 });
  }

  return new Response(JSON.stringify(data[0]), { status: 200 });
}
