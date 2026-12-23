const STEPS = [
  ["Chọn khu vực và giờ", "Lọc theo quận, ngày và khung giờ bạn rảnh."],
  ["Giữ sân còn trống", "Xem lịch từng sân, chọn đúng ô giờ cần đánh."],
  ["Xách vợt ra sân", "Lịch đặt nằm trong tài khoản, mở ra là thấy."],
];

const MARKS = [
  [160, 320],
  [420, 178],
  [612, 150],
];

export function Steps() {
  return (
    <section
      id="cach-dat"
      className="grid items-center gap-[clamp(32px,6vw,96px)] bg-cream px-[clamp(20px,5vw,76px)] py-[clamp(72px,9vw,140px)] wide:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div>
        <h2 className="poster text-[clamp(44px,6vw,92px)] text-court">
          Ba nhịp
          <br />
          là có sân
        </h2>
        <ol className="mt-9">
          {STEPS.map(([title, text], index) => (
            <li key={title} className="grid grid-cols-[52px_1fr] gap-4 border-t-2 border-ink py-[18px]">
              <span aria-hidden="true" className="poster text-[40px] leading-none! text-shuttle-ink">
                {index + 1}
              </span>
              <div>
                <b className="block text-xl leading-[1.55]">{title}</b>
                <span className="text-muted-foreground">{text}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <svg className="w-full" viewBox="0 0 760 470" role="img" aria-label="Sơ đồ sân cầu lông với đường cầu bay qua ba điểm 1, 2, 3">
        <g transform="rotate(-4 380 235)">
          <rect x="30" y="50" width="700" height="370" fill="var(--shuttle)" />
          <g fill="none" stroke="var(--cream)" strokeWidth="7">
            <rect x="54" y="74" width="652" height="322" />
            <path d="M54 104H706M54 366H706M94 74V396M666 74V396M284 74V396M476 74V396M54 235H284M476 235H706" />
          </g>
          <path d="M380 40V430" stroke="var(--court)" strokeWidth="12" />
          <path d="M160 320 Q250 60 420 178 T612 150" fill="none" stroke="var(--ink)" strokeWidth="6" strokeDasharray="3 17" strokeLinecap="round" />
          {MARKS.map(([x, y], index) => (
            <g key={x}>
              <circle cx={x} cy={y} r="42" fill="var(--court)" stroke="var(--cream)" strokeWidth="7" />
              <text x={x} y={y + 15} className="poster" fill="var(--cream)" fontSize="42" textAnchor="middle">
                {index + 1}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </section>
  );
}
