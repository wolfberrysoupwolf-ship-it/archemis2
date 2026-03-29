import fs from "fs";
import path from "path";

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function PostDetailPage({ params }: { params: { filename: string } }) {
  const filePath = path.join(process.cwd(), "public/uploads", params.filename);
  const stat = fs.statSync(filePath);

  const createdAt = stat.birthtime;
  const updatedAt = stat.mtime;
  const fileSize = stat.size;

  const createdAtText = createdAt.toLocaleString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

  const updatedAtText = updatedAt.toLocaleString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

  const isImage = /\.(png|jpg|jpeg|gif|webp)$/i.test(params.filename);
  const isPDF = /\.pdf$/i.test(params.filename);

  let fileType = "その他";
  let fileIcon = "📁";

  if (isImage) {
    fileType = "画像";
    fileIcon = "🖼️";
  }
  if (isPDF) {
    fileType = "PDF";
    fileIcon = "📄";
  }

  return (
    <div className="p-8 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

      {/* 戻るボタン */}
      <div className="md:col-span-4 mb-4">
        <a
          href="/posts"
          className="inline-block text-blue-600 hover:underline text-sm"
        >
          ← 投稿一覧に戻る
        </a>
      </div>

      {/* 左側：プレビュー */}
      <div className="md:col-span-3">
        <h1 className="text-2xl font-bold mb-4">{params.filename}</h1>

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
          <li><strong>作成日:</strong> {createdAtText}</li>
          <li><strong>更新日:</strong> {updatedAtText}</li>
          <li><strong>サイズ:</strong> {formatFileSize(fileSize)}</li>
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
