import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default async function Page({ params }: { params: { tag: string } }) {
  const tag = params.tag;

  const { data: post, error } = await supabase
    .from("post")
    .select("*")
    .contains("tags", [tag])
    .order("created_at", { ascending: false });

  if (error) {
    return <p className="p-8">エラーが発生しました。</p>;
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">タグ: {tag}</h1>

      <Link href="/post" className="text-blue-600 hover:underline text-sm">
        ← 投稿一覧に戻る
      </Link>

      <ul className="space-y-4 mt-6">
        {post?.map((post) => (
          <li
            key={post.id}
            className="border rounded p-4 hover:bg-gray-50 transition"
          >
            <Link
              href={`/post/${post.filename}`}
              className="text-blue-600 font-medium hover:underline"
            >
              {post.title}
            </Link>

            <p className="text-sm text-gray-500 mt-1">{post.description}</p>

            <div className="flex gap-2 mt-2">
              {post.tags.map((t: string) => (
                <Link
                  key={t}
                  href={`/tags/${encodeURIComponent(t)}`}
                  className="text-xs bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                >
                  {t}
                </Link>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
