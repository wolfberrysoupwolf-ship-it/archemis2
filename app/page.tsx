import { createClient } from "@supabase/supabase-js";

export default async function HomePage() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
      <h1 className="text-2xl font-bold">Detail</h1>

      <div className="flex flex-col items-center space-y-4 w-full">
        {posts?.map((post) => (
          <a
            key={post.id}
            href={`/posts/${post.id}`}
            className="w-full max-w-xl border rounded p-4 hover:bg-gray-50 transition"
          >
            <h2 className="text-lg font-semibold">{post.title}</h2>
            <p className="text-gray-600 line-clamp-2">{post.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}