import { createServerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export default async function UserProfilePage({ params }: { params: { id: string } }) {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies }
  );

  // プロフィール取得
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!profile) return <p>ユーザーが見つかりません</p>;

  // 投稿一覧
  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .eq("user_id", params.id)
    .order("created_at", { ascending: false });

  // コメント一覧
  const { data: comments } = await supabase
    .from("comments")
    .select("*, posts(title)")
    .eq("user_id", params.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      {/* プロフィールヘッダー */}
      <div className="bg-white p-6 rounded border flex gap-6">
        <img
          src={profile.avatar_url || "/default-avatar.png"}
          className="w-24 h-24 rounded-full border"
        />

        <div>
          <h1 className="text-3xl font-bold">{profile.name}</h1>
          <p className="text-gray-600">{profile.bio}</p>
          <p className="text-sm text-gray-500 mt-2">{params.id}</p>
        </div>
      </div>

      {/* 投稿一覧 */}
      <div className="bg-white p-6 rounded border">
        <h2 className="text-xl font-bold mb-4">投稿</h2>

        {posts?.length === 0 && <p className="text-gray-500">投稿はありません</p>}

        <div className="space-y-4">
          {posts?.map((p) => (
            <a
              key={p.id}
              href={`/posts/${p.id}`}
              className="block border p-4 rounded hover:bg-gray-50"
            >
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-gray-600">{p.description}</p>
            </a>
          ))}
        </div>
      </div>

      {/* コメント一覧 */}
      <div className="bg-white p-6 rounded border">
        <h2 className="text-xl font-bold mb-4">コメント</h2>

        {comments?.length === 0 && <p className="text-gray-500">コメントはありません</p>}

        <div className="space-y-4">
          {comments?.map((c) => (
            <div key={c.id} className="border p-4 rounded">
              <p className="text-gray-800">{c.content}</p>
              <p className="text-sm text-gray-500 mt-1">
                {new Date(c.created_at).toLocaleString()}
              </p>
              <a
                href={`/posts/${c.post_id}`}
                className="text-blue-600 text-sm mt-2 inline-block"
              >
                → 投稿を見る: {c.posts.title}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}