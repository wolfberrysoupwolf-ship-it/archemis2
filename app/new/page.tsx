"use client";

import { useState } from "react";
import { createPost } from "./actions";

export default function NewPostPage() {
  const [fileName, setFileName] = useState("");

  return (
    <form action={createPost} className="space-y-6">

      {/* Title */}
      <div className="space-y-2">
        <label className="font-medium text-red-700">Title</label>
        <input
          name="title"
          className="w-full border border-red-500 rounded p-2 bg-orange-50"
        />
      </div>

      {/* Desc */}
      <div className="space-y-2">
        <label className="font-medium text-red-700">Desc</label>
        <textarea
          name="description"
          className="w-full border border-red-500 rounded p-2 bg-orange-50 h-32"
        />
      </div>



      {/* File */}
      <div className="space-y-2">
        <label className="font-medium text-red-700">File</label>

        <label className="border border-red-500 p-3 rounded bg-orange-50 cursor-pointer block">
          Choose File
          <input
            type="file"
            name="file"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setFileName(file.name);
            }}
          />
        </label>
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <label className="font-medium text-red-700">Tags</label>
        <input
          name="tags"
          placeholder="tag1, tag2"
          className="w-full border border-red-500 rounded p-2 bg-orange-50"
        />
        <p className="text-xs text-gray-600"></p>
      </div>

      {/* 青ボタン */}
      <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
        Put on
      </button>
    </form>
  );
}