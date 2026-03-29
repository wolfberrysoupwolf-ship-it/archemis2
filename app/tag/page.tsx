import { supabase } from "@/lib/supabase";

export default async function TagPage({ params }: { params: { tag: string } }) {
  const tag = decodeURIComponent(params.tag);

  const { data: posts, error } = await supabase
    .from("posts")
    .select("*")
    .contains("tags", [tag]) // ← ここがポイント
    .order("created_at", { ascending: false });

  if (error) {
    return <p className="p-8">エラーが発生しました。</p>;
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">タグ: {tag}</h1>

      <a href="/posts" className="text-blue-600 hover:underline text-sm">
        ← 投稿一覧に戻る
      </a>

      <ul className="space-y-4 mt-6">
        {posts?.map((post) => (
          <li key={post.id} className="border rounded p-4 hover:bg-gray-50 transition">
            <a
              href={`/posts/${post.filename}`}
              className="text-blue-600 font-medium hover:underline"
            >
              {post.title}
            </a>

            <p className="text-sm text-gray-500 mt-1">{post.description}</p>

            <div className="flex gap-2 mt-2">
              {post.tags.map((t: string) => (
                <a
                  key={t}
                  href={`/tags/${encodeURIComponent(t)}`}
                  className="text-xs bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                >
                  {t}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
