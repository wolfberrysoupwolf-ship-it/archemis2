<form
  action={`/api/posts/${post.id}/delete`}
  method="POST"
  onSubmit={(e) => {
    if (!confirm("本当に削除しますか？")) {
      e.preventDefault();
    }
  }}
>
  <button
    type="submit"
    className="block w-full text-center bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition mt-4"
  >
    削除する
  </button>
</form>
