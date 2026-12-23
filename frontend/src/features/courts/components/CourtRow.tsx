import type { Ref } from "react";
import { motion, useIsPresent } from "motion/react";
import { spring, transition, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import type { Court } from "../mock";
import { CourtImage } from "./CourtImage";

export function CourtRow({ court, ref }: { court: Court; ref?: Ref<HTMLLIElement> }) {
  // Đang rời danh sách: ẩn khỏi trình đọc màn hình và không nhận focus.
  const present = useIsPresent();
  const reduce = useShouldReduceMotion();
  const timing = reduce ? transition.instant : { ...transition.fade, layout: spring.reflow };

  return (
    <motion.li
      ref={ref}
      layout={reduce ? false : "position"}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={timing}
      aria-hidden={!present || undefined}
      inert={!present}
      className="grid grid-cols-[96px_minmax(0,1fr)] items-start gap-x-4 gap-y-3 border-t-2 border-ink py-[26px] wide:grid-cols-[220px_minmax(0,1fr)_auto] wide:items-center wide:gap-x-7">
      <CourtImage src={court.imageUrl} />
      <div>
        <h2 className="text-[19px] leading-[1.3] font-bold wide:text-[23px]">{court.name}</h2>
        <p className="text-muted-foreground">{court.address}</p>
        <p className="mt-2 font-medium text-court">
          {court.availableSlots > 0 ? `Còn ${court.availableSlots} khung giờ trống` : "Đã kín lịch"}
        </p>
      </div>
      <p className="col-span-2 wide:col-span-1 wide:text-right">
        <b className="text-2xl">{court.price.toLocaleString("vi-VN")}đ</b>{" "}
        <span className="text-[15px] text-muted-foreground">/ giờ</span>
      </p>
    </motion.li>
  );
}
