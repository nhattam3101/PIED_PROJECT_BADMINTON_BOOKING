import type { ReactElement } from "react";
import { Fade } from "@animate-ui/react/primitives/effects/fade";
import { transition, useShouldReduceMotion } from "@animate-ui/react/utils/motion";

/** Hiện ra êm; reduced motion thì hiện ngay. */
export function FadeIn({ children }: { children: ReactElement }) {
  if (useShouldReduceMotion()) return children;
  return (
    <Fade asChild transition={transition.fade}>
      {children}
    </Fade>
  );
}
