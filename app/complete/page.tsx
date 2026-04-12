import Link from "next/link";

export default function CompletePage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-white">
      <div className="bg-black/40 backdrop-blur-md p-6 rounded-xl shadow-lg text-center">
        <h1 className="text-2xl font-bold">投稿が完了しました！</h1>

        <Link href="/" className="text-blue-300 underline block mt-4">
          一覧に戻る
        </Link>
      </div>
    </div>
  );
}
