import { Search } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Slide } from "@animate-ui/react/primitives/effects/slide";
import { spring, useShouldReduceMotion } from "@animate-ui/react/utils/motion";

import mascot from "@/assets/mascot-hero.svg";
import shuttle from "@/assets/mascot-shuttle.svg";
import { Button } from "@/shared/components/ui/button";

/** Một dòng tiêu đề bật lên: chỉ dịch chuyển, không bắt đầu từ opacity 0. */
function Line({ children, delay, still }: { children: string; delay: number; still: boolean }) {
  const line = <span className="block">{children}</span>;
  if (still) return line;
  return (
    <Slide asChild offset={40} delay={delay}>
      {line}
    </Slide>
  );
}

export function Hero() {
  const reduce = useShouldReduceMotion();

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
          <Line delay={0} still={reduce}>
            Tối nay
          </Line>{" "}
          <Line delay={120} still={reduce}>
            ra sân
          </Line>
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

      {/* Nhân vật nảy lên từ sau lưới. Quả cầu là lớp riêng cùng viewBox nên dừng đúng chỗ trong hình gốc. */}
      <motion.div
        initial={reduce ? false : { y: "35%" }}
        animate={{ y: 0 }}
        transition={{ ...spring.bounce, delay: 0.25 }}
        className="relative z-1 mt-4 -ml-[4%] mb-24 w-[112%] wide:absolute wide:right-[.5vw] wide:bottom-[18%] wide:m-0 wide:w-[min(47vw,760px)]"
      >
        <motion.img
          src={shuttle}
          alt=""
          aria-hidden="true"
          // Ẩn tới lúc bay, nếu không nó đứng đè lên đoạn mô tả.
          initial={reduce ? false : { x: "-110%", y: "18%", opacity: 0 }}
          animate={reduce ? { x: 0, y: 0 } : { x: ["-110%", "-45%", "0%"], y: ["18%", "-14%", "0%"], opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.35, ease: "easeOut", opacity: { delay: 0.35, duration: 0.15 } }}
          className="pointer-events-none absolute inset-0 size-full"
        />
        {/* `relative` để nhân vật nằm trên quả cầu như trong hình gốc. */}
        <img src={mascot} alt="Quả cầu lông đeo băng trán cam, cầm vợt và vẫy tay" className="relative block w-full" />
      </motion.div>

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
