import { createClient } from "@supabase/supabase-js";

export default async function PostDetailPage({ params }) {
  const { id } = await params;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data: post } = await supabase
    .from("post")
    .select("*")
    .eq("id", id)
    .single();

  const { data: comments } = await supabase
    .from("comments")
    .select("*")
    .eq("post_id", id)
    .order("id", { ascending: true });

  if (!post) {
    return (
      <div className="text-white p-6">
        投稿が見つかりません。
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 space-y-10 text-white">

      <div className="bg-black/40 backdrop-blur-md p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold">{post.title}</h1>
        <p className="mt-3 whitespace-pre-line">{post.description}</p>

        <a
          href={post.file_url}
          target="_blank"
          className="text-blue-300 underline mt-4 inline-block"
        >
          ファイルを見る →
        </a>
      </div>

      <div className="bg-black/40 backdrop-blur-md p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4">コメント</h2>

        {comments?.length === 0 && (
          <p className="text-gray-300">コメントはまだありません。</p>
        )}

        <div className="space-y-4">
          {comments?.map((c) => (
            <div key={c.id} className="border-b border-white/20 pb-3">
              <p>{c.content}</p>
              <p className="text-xs text-gray-300 mt-1">by {c.user_name}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
