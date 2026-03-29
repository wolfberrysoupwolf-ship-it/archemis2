import { createClient } from "@supabase/supabase-js";
import { CommentForm } from "./CommentForm";

export default async function PostDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  if (!post) {
    return <p className="p-8 text-red-600">投稿データが見つかりません。</p>;
  }

  const { data: comments } = await supabase
    .from("comments")
    .select("*")
    .eq("post_id", id)
    .order("created_at", { ascending: true });

  // ファイル判定
  const filePath = post.file_path; // 例: "public/test.png"
  const fileUrl = post.file_url;   // 例: "https://xxx.supabase.co/...pdf"

  const isImage = filePath && /\.(png|jpg|jpeg|gif|webp)$/i.test(filePath);
  const isPDF = fileUrl && /\.pdf$/i.test(fileUrl);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-10">

      {/* 投稿情報 */}
      <div className="border border-red-500 bg-orange-50 p-4 rounded space-y-2">
        <h1 className="text-3xl font-bold text-red-700">{post.title}</h1>
        <p className="text-gray-800">{post.description}</p>
      </div>

      {/* ファイルプレビュー */}
      <div>
        {isImage && (
          <img
            src={`/${filePath}`}
            alt={post.title}
            className="border rounded"
          />
        )}

        {isPDF && (
          <embed
            src={fileUrl}
            type="application/pdf"
            className="w-full h-[80vh] border rounded"
          />
        )}

        {!isImage && !isPDF && (
          <p className="text-gray-500">このファイル形式には対応していません。</p>
        )}
      </div>

      {/* コメント一覧 */}
      <div>
        <h2 className="text-xl font-bold text-red-700 mb-4">Comments</h2>

        <div className="space-y-4">
          {comments?.map((c) => (
            <div
              key={c.id}
              className="border border-red-500 bg-orange-50 p-3 rounded"
            >
              <p className="text-gray-800">{c.content}</p>
              <p className="text-xs text-gray-500">{c.created_at}</p>
            </div>
          ))}

          {comments?.length === 0 && (
            <p className="text-gray-600">No comments yet.</p>
          )}
        </div>
      </div>

      {/* コメントフォーム */}
      <CommentForm postId={id} />
    </div>
  );
}