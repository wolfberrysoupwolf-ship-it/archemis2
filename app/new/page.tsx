import { createPost } from "./actions";

export default function NewPostPage() {
  return (
    <form
      action={createPost}
      className="space-y-6 bg-white p-6 rounded-lg shadow-md"
    >
      <div className="space-y-2">
        <label className="font-medium">タイトル</label>
        <input
          name="title"
          className="w-full border rounded p-2"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="font-medium">説明</label>
        <textarea
          name="description"
          className="w-full border rounded p-2 h-32"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="font-medium">ファイル</label>
        <input
          type="file"
          name="file"
          className="w-full border rounded p-2"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="font-medium">タグ（カンマ区切り）</label>
        <input
          name="tags"
          className="w-full border rounded p-2"
        />
      </div>

      <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
        投稿する
      </button>
    </form>
  );
}