"use client";

import { createComment } from "../actions";

export function CommentForm({ postId }: { postId: string }) {
  return (
    <form action={createComment} className="space-y-3 mt-6">

      <input type="hidden" name="postId" value={postId} />

      <textarea
        name="content"
        placeholder="Write a comment..."
        className="w-full border border-red-500 bg-orange-50 rounded p-2 h-24"
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
        Add Comment
      </button>
    </form>
  );
}