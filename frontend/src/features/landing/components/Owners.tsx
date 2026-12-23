import { Link } from "react-router-dom";

import { useMe } from "@/features/auth/hooks/useMe";
import { Button } from "@/shared/components/ui/button";

const HOURS = ["18:00", "19:00", "20:00", "21:00"];
// true = đã đặt. Lịch minh họa, không phải dữ liệu thật.
const COURTS = [
  [true, true, false, false],
  [false, true, true, false],
  [true, false, true, true],
];

export function Owners() {
  const isGuest = useMe().data === null;

  return (
    <section
      id="chu-san"
      className="grid items-center gap-[clamp(32px,5vw,80px)] bg-shuttle px-[clamp(20px,5vw,76px)] py-[clamp(72px,8vw,120px)] text-ink [--focus:var(--ink)] wide:grid-cols-2"
    >
      <div>
        <h2 className="poster text-[clamp(44px,6vw,92px)]">
          Có sân?
          <br />
          Kín lịch đi
        </h2>
        <p className="mt-6 max-w-[26em] text-xl leading-[1.55]">
          Đưa lịch sân lên RallyHub để người chơi tự xem giờ trống, bạn đỡ phải nghe điện thoại cả buổi.
        </p>
        {isGuest && (
          <Button asChild variant="ink" size="pill" className="mt-8">
            <Link to="/register">Tạo tài khoản</Link>
          </Button>
        )}
      </div>

      <div className="overflow-x-auto rounded-[20px] border-[3px] border-ink bg-cream p-5" tabIndex={0} role="region" aria-label="Ví dụ lịch một buổi tối">
        <table className="w-full min-w-[440px] border-separate border-spacing-1.5 text-[15px]">
          <caption className="px-1.5 pb-2.5 text-left font-medium text-muted-foreground">Ví dụ lịch một buổi tối</caption>
          <thead>
            <tr>
              <td />
              {HOURS.map((hour) => (
                <th key={hour} scope="col" className="px-1.5 py-1 text-left font-bold">
                  {hour}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COURTS.map((slots, court) => (
              <tr key={court}>
                <th scope="row" className="px-1.5 py-1 text-left font-bold whitespace-nowrap">
                  Sân {court + 1}
                </th>
                {slots.map((booked, index) => (
                  <td
                    key={HOURS[index]}
                    className={
                      booked
                        ? "h-[46px] rounded-lg bg-court text-center font-medium text-cream"
                        : "h-[46px] rounded-lg text-center font-medium text-muted-foreground ring-2 ring-border ring-inset"
                    }
                  >
                    {booked ? "Đã đặt" : "Trống"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
