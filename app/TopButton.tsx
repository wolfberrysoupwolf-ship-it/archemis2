"use client";

import { useRouter } from "next/navigation";

export default function TopButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/")}
      style={{
        opacity: 0,            // ← 完全透明
        pointerEvents: "auto", // ← クリック可能
      }}
      className="
        w-[120px] h-[50px]     /* ← 必要なら当たり判定のサイズ調整 */
      "
    >
      トップへ戻る
    </button>
  );
}
