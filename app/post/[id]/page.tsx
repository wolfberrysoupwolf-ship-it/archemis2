import { createClient } from "@supabase/supabase-js";

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // ⭐ Next.js 16 では params は Promise なので await が必要
  const { id } = await params;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  // 投稿本体
  const { data: post } = await supabase
    .from("post")
    .select("*")
    .eq("id", id)
    .single();

  // 投稿が存在しない場合のガード
  if (!post) {
    return (
      <div className="bg-white border rounded-md p-6">
        <p className="text-gray-600">投稿が見つかりません。</p>
      </div>
    );
  }

  // コメント一覧
  const { data: comments } = await supabase
    .from("comments")
    .select("*")
    .eq("post_id", id)
    .order("id", { ascending: true });

  return (
    <div className="space-y-6">

      {/* 投稿本体 */}
      <div className="bg-white border rounded-md p-6">
        <h1 className="text-xl font-semibold">{post.title}</h1>
        <p className="text-gray-700 mt-2">{post.description}</p>

        <a
          href={post.file_url}
          target="_blank"
          className="text-blue-600 text-sm mt-4 inline-block"
        >
          ファイルを見る →
        </a>
      </div>

      {/* コメント一覧 */}
      <div className="bg-white border rounded-md p-6">
        <h2 className="text-lg font-semibold mb-4">コメント</h2>

        {comments?.length === 0 && (
          <p className="text-sm text-gray-500">コメントはまだありません。</p>
        )}

        <div className="space-y-4">
          {comments?.map((c) => (
            <div key={c.id} className="border-b pb-3">
              <p className="text-sm">{c.content}</p>
              <p className="text-xs text-gray-500 mt-1">by {c.user_name}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}