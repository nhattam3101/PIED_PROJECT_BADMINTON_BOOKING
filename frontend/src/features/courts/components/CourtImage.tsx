import { useState } from "react";

/** Ảnh sân; thiếu URL hoặc tải lỗi thì vẽ sân cam như mẫu. */
export function CourtImage({ src }: { src?: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="aspect-square overflow-hidden rounded-[14px] bg-shuttle wide:aspect-[16/10]">
      {src && !failed ? (
        <img src={src} alt="" loading="lazy" className="size-full object-cover" onError={() => setFailed(true)} />
      ) : (
        <svg data-testid="court-drawing" viewBox="0 0 220 138" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
          <g transform="rotate(-6 110 69)" fill="none" stroke="var(--cream)" strokeWidth="4">
            <rect x="14" y="18" width="192" height="102" />
            <path d="M14 30H206M14 108H206M76 18V120M144 18V120M14 69H76M144 69H206" />
            <path d="M110 6V132" stroke="var(--court)" strokeWidth="7" />
          </g>
        </svg>
      )}
    </div>
  );
}
