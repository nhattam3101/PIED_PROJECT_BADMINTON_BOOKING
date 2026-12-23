import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import mascot from "@/assets/mascot.svg";

/** Nửa poster xanh, nửa form trắng; mobile là dải poster trên, form dưới. */
export function AuthLayout({ slogan, children }: { slogan: [string, string]; children: ReactNode }) {
  return (
    <div className="grid min-h-svh grid-cols-[minmax(0,1fr)] content-start wide:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] wide:content-stretch">
      <div className="relative h-[230px] overflow-hidden bg-court px-5 py-4 text-cream [--focus:var(--shuttle)] wide:h-auto wide:px-[clamp(20px,5vw,76px)] wide:py-6">
        <Link to="/" className="poster relative z-2 inline-flex min-h-11 items-center text-[26px]">
          RallyHub
        </Link>
        <p className="poster tilt relative z-2 mt-[.7em] text-[46px] wide:mt-[1.1em] wide:text-[clamp(52px,7vw,112px)]">
          {slogan[0]}
          <br />
          {slogan[1]}
        </p>
        <svg className="absolute bottom-0 left-0 h-[30%] w-full" viewBox="0 0 800 260" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 150L800 30V260H0Z" fill="var(--shuttle)" />
          <path d="M0 150L800 30M90 260L640 54" stroke="var(--cream)" strokeWidth="8" />
        </svg>
        <img src={mascot} alt="" className="absolute -right-[34px] -bottom-3.5 w-[220px] max-w-none wide:right-0 wide:bottom-[4%] wide:w-[72%]" />
      </div>
      <div className="grid w-full max-w-[420px] gap-5 self-start justify-self-center px-5 py-8 wide:self-center">{children}</div>
    </div>
  );
}
