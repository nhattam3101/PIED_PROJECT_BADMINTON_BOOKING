import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { LoaderCircle } from "lucide-react";
import type { Ref } from "react";
import { ReducedMotionConfig, transition, useShouldReduceMotion } from "@animate-ui/react/utils/motion";

/** Nhãn nút submit: khi đang xử lý thì đổi chữ và thêm vòng xoay. */
export function SubmitLabel({ busy, idle, pending }: { busy: boolean; idle: string; pending: string }) {
  return (
    <ReducedMotionConfig>
      <span className="relative inline-flex">
        <AnimatePresence mode="popLayout" initial={false}>
          <Label key={String(busy)} busy={busy} text={busy ? pending : idle} />
        </AnimatePresence>
      </span>
    </ReducedMotionConfig>
  );
}

function Label({ busy, text, ref }: { busy: boolean; text: string; ref?: Ref<HTMLSpanElement> }) {
  const present = useIsPresent();
  const fade = useShouldReduceMotion() ? transition.instant : transition.swap;

  return (
    <motion.span
      ref={ref}
      aria-hidden={!present || undefined}
      className="inline-flex items-center gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={fade}
    >
      {busy && <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />}
      {text}
    </motion.span>
  );
}
