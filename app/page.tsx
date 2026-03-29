import { createClient } from "@supabase/supabase-js";

export default async function HomePage() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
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

<a href={`/post/${p.id}`} className="text-blue-600 text-sm mt-2 inline-block">
  詳細を見る →
</a>

          {p.tags?.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {p.tags.map((t: string) => (
                <span
                  key={t}
                  className="px-2 py-1 bg-gray-200 rounded text-xs"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}