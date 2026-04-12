import "./globals.css";
import TopButton from "./TopButton";

export const metadata = {
  title: "Archemis2",
  description: "Cosmic UI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="relative min-h-screen overflow-x-hidden">

        {/* 背景 */}
        <div className="fixed inset-0 -z-10 bg-main" />

        {/* トップページボタン（3番目） */}
        <div
          style={{
            position: "fixed",
            top: "90px",
            left: "150px",
            zIndex: 30, // ← 投稿一覧より下、投稿ボタンより上
          }}
        >
          <TopButton />
        </div>

        <main className="relative z-40 w-full sans-serif">
          {children}
        </main>

      </body>
    </html>
  );
}
