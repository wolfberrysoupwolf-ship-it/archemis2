import { cookies } from "next/headers";
import { createServerClient } from "@supabase/auth-helpers-nextjs";

export default async function HomePage() {
  const cookieStore = await cookies(); // ← ⭐ 必ず await

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name) {
          return cookieStore.get(name)?.value;
        },
      },
    }
  );

  const { data: post } = await supabase
    .from("post")
    .select("*")
    .order("id", { ascending: false });

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {post?.map((p) => (
        <div key={p.id} className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-bold">{p.title}</h2>
          <p className="text-sm text-gray-600">{p.description}</p>

          <a
            href={p.file_url}
            target="_blank"
            className="text-blue-600 underline block mt-2"
          >
            ファイルを見る
          </a>

          <a
            href={`/post/${p.id}`}
            className="text-blue-600 text-sm mt-2 inline-block"
          >
            詳細を見る →
          </a>
        </div>
      ))}
    </div>
  );
}