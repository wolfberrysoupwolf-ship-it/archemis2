import { supabase } from "@/lib/supabase";

export default async function Page() {
  const { data, error } = await supabase.storage
    .from("designs")
    .list("public");

  console.log("data:", data);
  console.log("error:", error);

  return <div>Storage test</div>;
}