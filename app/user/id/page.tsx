export default async function Page({ params }: { params: { id: string } }) {
  const id = params.id;

  return (
    <div>
      User ID: {id}
    </div>
  );
}
