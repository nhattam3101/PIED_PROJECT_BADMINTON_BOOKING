import type { FormEvent } from "react";
import { AnimatePresence } from "motion/react";
import { Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { ReducedMotionConfig } from "@animate-ui/react/utils/motion";

import mascot from "@/assets/mascot-light.svg";
import { Button } from "@/shared/components/ui/button";
import { MOCK_COURTS } from "../mock";
import { searchCourts } from "../search";
import { CourtRow } from "./CourtRow";

const PAD = "px-5 wide:px-[clamp(20px,5vw,76px)]";

export function CourtSearchPage() {
  // Từ khóa nằm trên URL: F5, quay lại và gửi link đều giữ kết quả.
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const courts = searchCourts(MOCK_COURTS, query);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q")).trim();
    setParams(q ? { q } : {});
  };

  return (
    <>
      <div className="bg-court text-cream [--focus:var(--shuttle)]">
        <h1 className={`poster pt-2 text-[clamp(40px,5vw,72px)] ${PAD}`}>Tìm sân</h1>
        <form role="search" key={query} onSubmit={onSubmit} className={`flex flex-col gap-3 pt-6 pb-9 wide:flex-row wide:items-end ${PAD}`}>
          <label className="grid flex-1 gap-1.5 text-[15px] font-medium">
            Khu vực hoặc tên sân
            <input
              name="q"
              type="search"
              defaultValue={query}
              className="h-14 w-full min-w-0 rounded-[14px] bg-cream px-4 text-[17px] font-medium text-ink"
            />
          </label>
          <Button type="submit" variant="shuttle" size="pill">
            <Search aria-hidden="true" strokeWidth={2.5} />
            Tìm
          </Button>
        </form>
      </div>

      <div className={`pt-8 pb-20 ${PAD}`}>
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
          <p role="status" className="text-[22px] font-bold">
            {courts.length} sân{query && ` cho “${query}”`}
          </p>
          <p className="text-muted-foreground">Dữ liệu mẫu để xem bố cục</p>
        </div>
        <ReducedMotionConfig>
          {/* popLayout đưa hàng đang rời ra khỏi dòng chảy, cần `relative`. */}
          <ul className="relative">
            <AnimatePresence initial={false} mode="popLayout">
              {courts.map((court) => (
                <CourtRow key={court.id} court={court} />
              ))}
            </AnimatePresence>
          </ul>
        </ReducedMotionConfig>
        {courts.length === 0 && (
          <div className="flex flex-col items-center gap-4 border-t-2 border-ink py-12 text-center">
            <img src={mascot} alt="" className="w-56" />
            <p className="text-xl font-bold">Không tìm thấy sân nào</p>
            <p className="text-muted-foreground">Thử tên quận hoặc tên sân khác.</p>
            <Button size="pill" onClick={() => setParams({})}>
              Xóa bộ lọc
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
