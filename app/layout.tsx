import "./globals.css";

export const metadata = {
  title: "Archemis2",
  description: "GitHub風の住宅設計投稿サイト",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-orange-50 flex justify-center p-6">

      {/* ここが中央ボックス */}
      <div className="w-full max-w-xl space-y-8">
      {/* ヘッダーも中央ボックスの中に入れる */}
          <header className="w-full bg-white border-b p-4 flex justify-between items-center">
            <a href="/new" className="font-bold text-xl">New</a>
            <a href="/" className="font-bold text-xl">List</a>
          </header>
          <main>
              {children}
          </main>
      </div>
      </body>
    </html>
  );
}