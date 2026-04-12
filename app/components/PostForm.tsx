"use client";

import { useState } from "react";

export default function PostForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="bg-black/40 p-4 rounded-xl text-white border border-white/10 backdrop-blur-md">
      <h2 className="text-lg font-bold mb-3 text-[#f7e9b5]">PUSH</h2>

      <input
        type="text"
        placeholder="タイトル"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full mb-3 p-2 rounded bg-white/10 text-white"
      />

      <textarea
        placeholder="説明"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full mb-3 p-2 rounded bg-white/10 text-white"
      />

      <button
        className="w-full bg-[#f7e9b5] text-black font-bold py-2 rounded"
      >
        投稿する（仮）
      </button>
    </div>
  );
}
