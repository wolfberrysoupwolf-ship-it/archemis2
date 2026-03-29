import { getUserProfile } from "./actions";

export default async function UserPage({ params }: { params: { id: string } }) {
  const profile = await getUserProfile(params.id);

  if (!profile) {
    return <p>ユーザーが見つかりません</p>;
  }

  return (
    <div>
      <h1>{profile.name}</h1>
      <p>{profile.bio}</p>
    </div>
  );
}