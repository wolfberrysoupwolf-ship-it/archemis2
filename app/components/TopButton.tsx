"use client";

import { useRouter } from "next/navigation";

export default function TopButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => {
        router.push("/");
        router.refresh();
      }}
      className="
        font-sans font-bold
        text-[#f7e9b5]
        bg-white/10
        backdrop-blur-xl
        border border-white/20
        px-5 py-2
        rounded-xl
        shadow-[0_0_8px_rgba(255,255,255,0.15)]
        hover:bg-white/20
        transition
        whitespace-nowrap
      "
    >
      トップページ
    </button>
  );
}
