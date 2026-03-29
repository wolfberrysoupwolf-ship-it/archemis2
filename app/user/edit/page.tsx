import { createServerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { updateProfile } from "./actions";

export default async function EditProfilePage() {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies }
  );

  // ログインユーザー
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return <p>ログインが必要です</p>;

  // プロフィール取得
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded border space-y-6">
      <h1 className="text-2xl font-bold">プロフィール編集</h1>

      <form action={updateProfile} className="space-y-4" encType="multipart/form-data">
        {/* 名前 */}
        <div>
          <label className="block text-sm font-semibold">名前</label>
          <input
            type="text"
            name="name"
            defaultValue={profile?.name || ""}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Bio */}
        <div>
          <label className="block text-sm font-semibold">自己紹介</label>
          <textarea
            name="bio"
            defaultValue={profile?.bio || ""}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* アバター */}
        <div>
          <label className="block text-sm font-semibold">アバター画像</label>

          {profile?.avatar_url && (
            <img
              src={profile.avatar_url}
              className="w-24 h-24 rounded-full border mb-2"
            />
          )}

          <input type="file" name="avatar" />
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          保存する
        </button>
      </form>
    </div>
  );
}