"use client";

import { useEffect, useState } from "react";
import PostFormModal from "./components/PostFormModal";
import PostButton from "./PostButton";
import Image from "next/image";

// Post の型を定義（必要な項目だけ）
type Post = {
  id: string;
  title: string;
  description: string | null;
  file_url: string | null;
  created_at: string;
};

export default function HomePage() {
  const [post, setPost] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    try {
      const res = await fetch("/api/get-posts", { cache: "no-store" });
      const data = await res.json();

      const sorted = Array.isArray(data.post)
        ? data.post.sort(
            (a: Post, b: Post) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime()
          )
        : [];

      setPost(sorted);
    } catch (e) {
      console.error("投稿一覧の取得に失敗:", e);
      setPost([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0);
    load();
  }, []);

  return (
    <>
      {/* 投稿ボタン（最背面） */}
      <div
        style={{
          position: "fixed",
          bottom: "210px",
          right: "38px",
          zIndex: 10,
        }}
        onClick={() => setShowForm(true)}
      >
        <PostButton />
      </div>

      {/* 投稿フォーム（最前面） */}
      {showForm && (
        <div style={{ zIndex: 9999, position: "fixed", inset: 0 }}>
          <PostFormModal
            onClose={() => setShowForm(false)}
            onPosted={() => {
              load();
              setShowForm(false);
            }}
          />
        </div>
      )}

      {/* 投稿一覧（2番目） */}
      <div
        className="w-full flex flex-col items-center px-4 mt-[65vh] relative"
        style={{ zIndex: 40 }}
      >
        {loading && (
          <p className="text-[#f7e9b5] mt-10">読み込み中...</p>
        )}

        <div className="w-full flex flex-col items-center">
          {post.map((p) => (
            <div
              key={p.id}
              className="
                w-full bg-black/20
                border border-transparent
                rounded-xl p-4
                shadow-[0_0_6px_rgba(0,0,0,0.4)]
                min-h-[80px]
                mb-6
              "
            >
              <p className="text-[#f7e9b5] mb-2 text-lg font-bold">
                {p.title}
              </p>

              {p.file_url &&
                p.file_url.match(/\.(jpg|jpeg|png)$/i) && (
                  <Image
                    src={p.file_url}
                    alt="投稿画像"
                    width={800}
                    height={600}
                    className="w-full rounded-lg mb-3"
                  />
                )}

              {p.file_url &&
                p.file_url.match(/\.pdf$/i) && (
                  <a
                    href={p.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline"
                  >
                    PDF を開く
                  </a>
                )}

              <p
                className="
                  text-white/80 text-sm
                  break-words
                  whitespace-pre-wrap
                "
              >
                {p.description || ""}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
