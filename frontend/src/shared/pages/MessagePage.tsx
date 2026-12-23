import type { ReactNode } from "react";

import mascot from "@/assets/mascot-light.svg";

/** 404, không đủ quyền, lỗi: nhân vật, một câu, một đường quay về. */
export function MessagePage({ title, text, action }: { title: string; text: string; action: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-5 px-5 py-16 text-center">
      <img src={mascot} alt="" className="w-64 max-w-full" />
      <h1 className="poster text-[clamp(36px,6vw,64px)] text-court">{title}</h1>
      <p className="max-w-[30em] text-muted-foreground">{text}</p>
      {action}
    </div>
  );
}
