export default function PostCard({ post }: any) {
  return (
    <a
      href={`/posts/${post.id}`}
      className="block bg-white p-4 rounded border hover:bg-gray-50"
    >
      <h2 className="text-xl font-bold">{post.title}</h2>

      {post.file_url && (
        <img src={post.file_url} className="mt-2 rounded border" />
      )}

      <p className="text-gray-700 mt-2">{post.description}</p>

      <div className="text-sm text-gray-500 mt-2">
        {post.tags?.join(", ")}
      </div>
    </a>
  );
}