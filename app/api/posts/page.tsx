import fs from "fs";
import path from "path";
import { supabase } from "@/lib/supabase";

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function PostDetailPage({ params }: { params: { filename: string } }) {
  // Supabase から投稿データ取得
  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("filename", params.filename)
    .single();

  if (!post) {
    return <p className="p-8">投稿データが見つかりません。</p>;
  }

  // ファイル情報
  const filePath = path.join(process.cwd(), "public/uploads", params.filename);
  const stat = fs.statSync(filePath);

  const fileCreatedAt = stat.birthtime.toLocaleString("ja-JP");
  const fileUpdatedAt = stat.mtime.toLocaleString("ja-JP");
  const fileSize = formatFileSize(stat.size);

  const isImage = /\.(png|jpg|jpeg|gif|webp)$/i.test(params.filename);
  const isPDF = /\.pdf$/i.test(params.filename);

  let fileType = "その他";
  let fileIcon = "📁";
  if (isImage) { fileType = "画像"; fileIcon = "🖼️"; }
  if (isPDF) { fileType = "PDF"; fileIcon = "📄"; }

  return (
    <div className="p-8 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

      {/* 戻るボタン */}
      <div className="md:col-span-4 mb-4">
        <a href="/posts" className="text-blue-600 hover:underline text-sm">
          ← 投稿一覧に戻る
        </a>
      </div>

      {/* 左側：プレビュー */}
      <div className="md:col-span-3">
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>

        <p className="text-gray-600 mb-4">{post.description}</p>

        <div className="flex gap-2 mb-6">
          {post.tags.map((tag: string) => (
            <span key={tag} className="text-xs bg-gray-200 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>

        {isImage && (
          <img
            src={`/uploads/${params.filename}`}
            alt={params.filename}
            className="border rounded"
          />
        )}

        {isPDF && (
          <embed
            src={`/uploads/${params.filename}`}
            type="application/pdf"
            className="w-full h-[80vh] border rounded"
          />
        )}

        {!isImage && !isPDF && (
          <p className="text-gray-500">このファイル形式には対応していません。</p>
        )}
      </div>

      {/* 右側：ファイル情報サイドバー */}
      <div className="md:col-span-1 border rounded p-4 h-fit bg-gray-50">
        <h2 className="text-lg font-semibold mb-3">ファイル情報</h2>

        <ul className="text-sm text-gray-700 space-y-2 mb-4">
          <li><strong>種類:</strong> {fileIcon} {fileType}</li>
          <li><strong>DB作成日:</strong> {new Date(post.created_at).toLocaleString("ja-JP")}</li>
          <li><strong>DB更新日:</strong> {new Date(post.updated_at).toLocaleString("ja-JP")}</li>
          <li><strong>ファイル作成日:</strong> {fileCreatedAt}</li>
          <li><strong>ファイル更新日:</strong> {fileUpdatedAt}</li>
          <li><strong>サイズ:</strong> {fileSize}</li>
        </ul>

        <a
          href={`/uploads/${params.filename}`}
          download
          className="block text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          ダウンロード
        </a>
      </div>
    </div>
  );
}
