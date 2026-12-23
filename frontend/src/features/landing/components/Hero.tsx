import { Search } from "lucide-react";
import { Link } from "react-router-dom";

import mascot from "@/assets/mascot.svg";
import { Button } from "@/shared/components/ui/button";

export function Hero() {
  return (
    // Trừ chiều cao SiteNav để hero + navbar vừa một màn hình.
    <section className="relative overflow-hidden bg-court text-cream [--focus:var(--shuttle)] wide:flex wide:min-h-[calc(min(900px,100svh)-92px)] wide:flex-col">
      <svg
        className="absolute inset-x-0 bottom-0 h-[200px] w-full wide:h-[30%]"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 190 L1440 20 V300 H0Z" fill="var(--shuttle)" />
        <path d="M0 190 L1440 20" stroke="var(--cream)" strokeWidth="9" />
        <path d="M120 300 L1120 60 M840 92 L1440 236" stroke="var(--cream)" strokeWidth="8" fill="none" />
      </svg>

      <div className="relative z-2 flex-1 px-5 pt-3 wide:px-[clamp(20px,5vw,76px)] wide:pt-[3vh] wide:pb-60">
        <h1 className="poster tilt mt-[.28em] text-[21.5vw] wide:text-[clamp(68px,11.2vw,176px)]">
          Tối nay
          <br />
          ra sân
        </h1>
        <p className="mt-[1.3em] mb-[1.1em] max-w-[25em] text-lg leading-snug wide:mt-[1.6em] wide:mb-[1.3em] wide:text-[clamp(18px,1.7vw,24px)]">
          <b>Tìm sân cầu lông gần bạn,</b>
          <br />
          xem giờ trống và đặt luôn.
        </p>
        <Button asChild variant="shuttle" size="pill" className="w-full wide:w-auto">
          <Link to="/courts">
            <Search aria-hidden="true" strokeWidth={2.5} />
            Tìm sân trống
          </Link>
        </Button>
      </div>

      <img
        src={mascot}
        alt="Quả cầu lông đeo băng trán cam, cầm vợt và vẫy tay"
        className="relative z-1 mt-4 -ml-[4%] mb-24 block w-[112%] max-w-none motion-safe:animate-bob wide:absolute wide:right-[.5vw] wide:bottom-[18%] wide:m-0 wide:w-[min(47vw,760px)]"
      />

      <svg className="absolute right-0 bottom-0 z-2 w-[78vw] wide:w-[39vw] wide:max-w-[620px]" viewBox="0 0 680 300" aria-hidden="true">
        <defs>
          <pattern id="mesh" width="19" height="19" patternUnits="userSpaceOnUse">
            <path d="M0 0H19V19" fill="none" stroke="var(--cream)" strokeWidth="3" />
          </pattern>
        </defs>
        <path d="M40 60 L680 150 V300 L40 212Z" fill="var(--court)" />
        <path d="M40 60 L680 150 V300 L40 212Z" fill="url(#mesh)" />
        <path d="M36 48 L680 138 V168 L36 78Z" fill="var(--cream)" stroke="var(--court)" strokeWidth="6" />
        <rect x="14" y="26" width="38" height="216" rx="14" fill="var(--cream)" stroke="var(--court)" strokeWidth="8" />
      </svg>
    </section>
  );
}
