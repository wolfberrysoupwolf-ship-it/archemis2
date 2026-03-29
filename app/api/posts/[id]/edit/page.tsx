"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function EditPostPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("id", params.id)
        .single();

      if (data) {
        setTitle(data.title);
        setDescription(data.description || "");
        setTags(data.tags.join(", "));
      }

      setLoading(false);
    };

    fetchPost();
  }, [params.id]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const { error } = await supabase
      .from("posts")
      .update({
        title,
        description,
        tags: tags.split(",").map((t) => t.trim()),
      })
      .eq("id", params.id);

    if (error) {
      alert("更新に失敗しました");
      return;
    }

    router.push(`/posts/${params.id}`);
  };

  if (loading) return <p className="p-8">読み込み中...</p>;

  return (
    <form onSubmit={handleSubmit} className="p-8 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">投稿を編集</h1>

      <input
        type="text"
        placeholder="タイトル"
        className="w-full border p-2 rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="説明文"
        className="w-full border p-2 rounded"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="text"
        placeholder="タグ（カンマ区切り）"
        className="w-full border p-2 rounded"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        更新する
      </button>
    </form>
  );
}
