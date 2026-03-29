import "./globals.css";

export const metadata = {
  title: "Archemis2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-gray-100 text-gray-900">
        <header className="w-full bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">Archemis2</h1>
            <nav className="space-x-4">
              <a href="/" className="text-blue-600">Home</a>
              <a href="/new" className="text-blue-600">New</a>
            </nav>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}