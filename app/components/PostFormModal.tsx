"use client";

import { useState } from "react";

export default function PostFormModal({ onClose, onPosted }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      if (file) formData.append("file", file);

      const res = await fetch("/api/create-post", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("投稿に失敗しました");

      onPosted();
      setTitle("");
      setDescription("");
      setFile(null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* 暗幕 */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
        onClick={onClose}
      />

      {/* モーダル本体 */}
      <form
        onSubmit={handleSubmit}
        className="
          fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[90%] max-w-md
          bg-black/40 border border-white/10 backdrop-blur-xl
          rounded-xl p-5 z-[9999]
          text-white
        "
      >
        <h2 className="text-lg font-bold mb-3 text-[#f7e9b5]">POST</h2>

        <input
          type="text"
          placeholder="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-3 p-2 rounded bg-white/10 text-white"
          required
        />

        <textarea
          placeholder="discription"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          
          className="w-full mb-3 p-2 rounded bg-white/10 text-white"
        />

        {/* 画像アップロード */}
        <div className="mt-4 mb-4">
  <label
    className="
      w-full
      bg-white/5 border border-white/20 rounded-xl p-3
      text-[#f7e9b5]
      font-bold
      font-sans
      cursor-pointer
      block
      text-left
    "
  >
    Choose File
    <input
      type="file"
      onChange={(e) => setFile(e.target.files?.[0] ?? null)}
      className="hidden"
    />
  </label>

  {file && (
    <p className="text-[#f7e9b5] text-sm mt-2 font-sans text-left">
      {file.name}
    </p>
  )}
</div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#f7e9b5] text-black font-bold py-2 rounded"
        >
          {loading ? "pushing..." : "PUSH"}
        </button>
      </form>
    </>
  );
}
