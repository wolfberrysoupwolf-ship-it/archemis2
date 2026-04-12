"use client";

import { useRouter } from "next/navigation";

export default function PostButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/new")}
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
      "
    >
      PUSH
    </button>
  );
}
