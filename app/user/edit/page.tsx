import { getProfile } from "./actions";
import { updateProfile } from "./actions";
import Image from "next/image";

export default async function EditProfilePage() {
  const data = await getProfile();

  if (!data || !data.user) {
    return <p>ログインが必要です</p>;
  }

  const { profile } = data;

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded border space-y-6">
      <h1 className="text-2xl font-bold">プロフィール編集</h1>

      <form action={updateProfile} className="space-y-4" encType="multipart/form-data">
        <div>
          <label className="block text-sm font-semibold">名前</label>
          <input
            type="text"
            name="name"
            defaultValue={profile?.name || ""}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold">自己紹介</label>
          <textarea
            name="bio"
            defaultValue={profile?.bio || ""}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold">アバター画像</label>

          {profile?.avatar_url && (
            <Image
              src={profile.avatar_url}
              alt="アバター画像"
              width={96}
              height={96}
              className="w-24 h-24 rounded-full border mb-2 object-cover"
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
