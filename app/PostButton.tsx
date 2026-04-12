"use client";

export default function PostButton() {
  return (
    <button
      style={{
        opacity: 0,            // ← 完全透明
        pointerEvents: "auto", // ← クリック可能
      }}
      className="
        w-[120px] h-[50px]     /* ← 当たり判定のサイズ */
      "
    >
     PUSH
    </button>
  );
}
