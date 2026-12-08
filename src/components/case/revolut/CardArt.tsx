import type { CSSProperties, ReactNode } from "react";

/*
 * Карты для концепта Revolut: лицевая и обратная сторона, всё нарисовано в CSS / SVG.
 * Размеры внутри карты — в cqw (доля ширины карты), поэтому карта масштабируется в любом контейнере.
 * Пропорции — как у настоящей карты: 85.6 × 53.98 мм.
 */

export type Design = "midnight" | "mint" | "black" | "rose" | "aurora" | "confetti";

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const BRUSHED = "repeating-radial-gradient(circle at 30% 40%, rgba(255,255,255,.07) 0 1px, transparent 1px 3px)";

type Look = { bg: string; ink: string; back: string; metal?: boolean };

export const LOOKS: Record<Design, Look & { name: string }> = {
  midnight: { name: "Midnight", bg: `${NOISE}, linear-gradient(135deg,#3a4a6e 0%,#25304b 55%,#1b2338 100%)`, ink: "#e9edf5", back: "#1d2539" },
  mint: { name: "Sage", bg: `${NOISE}, linear-gradient(140deg,#c8d9cc 0%,#9db8a6 60%,#86a592 100%)`, ink: "#20372a", back: "#7f9d8a" },
  black: { name: "Onyx", bg: `${NOISE}, linear-gradient(150deg,#262626 0%,#111 70%)`, ink: "#d9d9d9", back: "#141414" },
  rose: {
    name: "Rose metal",
    bg: `${BRUSHED}, conic-gradient(from 210deg at 30% 40%,#e9b9a4,#f7dccf,#c98d77,#f3cfbf,#b97a64,#e9b9a4)`,
    ink: "#5a2f22",
    back: "#c4907c",
    metal: true,
  },
  aurora: {
    name: "Aurora",
    bg: `${NOISE}, radial-gradient(120% 140% at 0% 0%,#7b5cff 0%,transparent 55%), radial-gradient(120% 140% at 100% 100%,#c8ff4d 0%,transparent 50%), radial-gradient(90% 120% at 100% 0%,#19c3d6 0%,transparent 60%), #2a2350`,
    ink: "#ffffff",
    back: "#2a2350",
  },
  confetti: { name: "Confetti", bg: `${NOISE}, #f3ede4`, ink: "#1d1d1f", back: "#e8e0d3" },
};

/* ——— мелкие детали карты ——— */

function Chip() {
  return (
    <span
      className="absolute rounded-[1.3cqw] shadow-[inset_0_0_0_0.25cqw_rgba(0,0,0,.18)]"
      style={{
        left: "8%",
        top: "37%",
        width: "12.5cqw",
        height: "9.5cqw",
        background: "linear-gradient(135deg,#e8e3d6,#b9b2a2 45%,#efe9dc 70%,#a8a090)",
      }}
    >
      <svg viewBox="0 0 50 38" className="absolute inset-0 size-full opacity-40" aria-hidden>
        <path d="M0 13h17v12H0M50 13H33v12h17M17 0v38M33 0v38M17 19h16" fill="none" stroke="#5c5548" strokeWidth="1.4" />
      </svg>
    </span>
  );
}

function Wordmark({ color, className = "", style }: { color: string; className?: string; style?: CSSProperties }) {
  return (
    <span className={`absolute font-semibold tracking-[-0.04em] ${className}`} style={{ color, fontSize: "7.4cqw", lineHeight: 1, ...style }}>
      Revolut
    </span>
  );
}

function Visa({ color }: { color: string }) {
  return (
    <span className="absolute font-black italic tracking-[-0.02em]" style={{ right: "7%", bottom: "9%", color, fontSize: "8cqw", lineHeight: 1 }}>
      VISA
    </span>
  );
}

function Contactless({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="absolute" style={{ left: "24%", top: "38.5%", width: "6.5cqw" }} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M8 7.5a6 6 0 0 1 0 9M11.5 5a9.5 9.5 0 0 1 0 14M15 2.5a13 13 0 0 1 0 19" opacity=".8" />
    </svg>
  );
}

/* ——— иллюстрации на лицевой стороне ——— */

/** Ночной город в одну линию: мост-арка, башни, луна. Своя иллюстрация концепта. */
export function CityLine({ color = "#e9edf5" }: { color?: string }) {
  return (
    <svg viewBox="0 0 220 120" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="176" cy="26" r="11" />
      <path d="M170 20a9 9 0 0 0 9 13" opacity=".6" />
      <path d="M150 12l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5zM204 50l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" strokeWidth="1.4" />
      <path d="M14 108h192" />
      <path d="M40 108V58l10-14 10 14v50M40 70h20M46 84h8" />
      <path d="M50 44V34l4 2-4 2" strokeWidth="1.6" />
      <path d="M60 108V80h96v28" />
      <path d="M74 108a34 26 0 0 1 68 0" />
      <path d="M84 108a24 18 0 0 1 48 0" />
      <path d="M60 80l6-8h84l6 8M72 72v-6h8v6M100 72v-6h8v6M128 72v-6h8v6" />
      <path d="M156 108V64l9-12 9 12v44M156 76h18" />
      <path d="M165 52v-8" strokeWidth="1.6" />
    </svg>
  );
}

function Leaves({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 200 120" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M150 118C150 80 160 50 188 22" />
      <path d="M155 84c-18-6-30-20-32-40 18 4 30 18 32 40zM162 62c4-20 16-32 34-36-2 18-14 32-34 36zM170 44c-12-10-16-24-12-38 12 8 16 22 12 38z" />
      <path d="M158 84l-18-26M164 60l20-20M168 42l-6-24" opacity=".6" />
      <path d="M118 118c4-22 0-40-16-56" />
      <path d="M112 92c-14 2-26-6-32-20 14-2 26 6 32 20zM106 74c6-12 6-24-2-34-6 12-6 24 2 34z" />
    </svg>
  );
}

function Confetti() {
  const dots: [number, number, number, string, "c" | "s" | "t"][] = [
    [58, 22, 6, "#ff6b4a", "c"],
    [70, 40, 5, "#2f6bff", "s"],
    [88, 20, 4, "#ffc531", "t"],
    [40, 50, 3, "#1d1d1f", "c"],
    [86, 36, 6, "#7bdc9a", "c"],
    [54, 50, 4, "#ffc531", "s"],
    [94, 42, 3, "#ff6b4a", "c"],
    [44, 26, 3, "#7bdc9a", "t"],
    [72, 30, 3, "#1d1d1f", "s"],
  ];
  return (
    <svg viewBox="0 0 100 63" className="absolute inset-0 size-full" aria-hidden>
      {dots.map(([x, y, r, c, k], i) =>
        k === "c" ? (
          <circle key={i} cx={x} cy={y} r={r} fill={c} />
        ) : k === "s" ? (
          <rect key={i} x={x - r} y={y - r} width={r * 2} height={r * 2} rx={1} fill={c} transform={`rotate(${i * 17} ${x} ${y})`} />
        ) : (
          <path key={i} d={`M${x} ${y - r}L${x + r} ${y + r}H${x - r}Z`} fill={c} transform={`rotate(${i * 23} ${x} ${y})`} />
        ),
      )}
    </svg>
  );
}

function Monogram({ text, color }: { text: string; color: string }) {
  return (
    <span
      className="absolute font-semibold tracking-[-0.06em]"
      style={{
        right: "6%",
        top: "4%",
        fontSize: "40cqw",
        lineHeight: 1,
        color: "transparent",
        WebkitTextStroke: `0.35cqw ${color}`,
        opacity: 0.55,
      }}
    >
      {text}
    </span>
  );
}

/** Рисунок по умолчанию для каждого дизайна (можно заменить своим через children). */
function DefaultArt({ design, look }: { design: Design; look: Look }) {
  switch (design) {
    case "midnight":
      return (
        <div className="absolute" style={{ right: "6%", top: "14%", width: "52%" }}>
          <CityLine color={look.ink} />
        </div>
      );
    case "mint":
      return (
        <div className="absolute" style={{ right: "24%", bottom: "0", width: "54%" }}>
          <Leaves color={look.ink} />
        </div>
      );
    case "black":
      return <Monogram text="SL" color="#bdbdbd" />;
    case "confetti":
      return <Confetti />;
    default:
      return null;
  }
}

/** Лицевая сторона. children — свой рисунок поверх фона (для редактора). */
export function CardFront({
  design,
  art = true,
  children,
  className = "",
  style,
}: {
  design: Design;
  art?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const look = LOOKS[design];
  return (
    <div
      className={`relative aspect-[1.586] w-full overflow-hidden rounded-[4.6%/7.3%] [container-type:inline-size] ${className}`}
      style={{ background: look.bg, boxShadow: "inset 0 0 0 1px rgba(255,255,255,.12)", ...style }}
    >
      {look.metal && <span className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,.45)_45%,transparent_60%)] mix-blend-overlay" />}
      {art && <DefaultArt design={design} look={look} />}
      {children}
      <Wordmark color={look.ink} style={{ left: "7%", top: "9%" }} />
      <Chip />
      <Contactless color={look.ink} />
      <Visa color={look.ink} />
    </div>
  );
}

/** Обратная сторона карты без номеров: имя, подпись про приложение, логотипы. */
export function CardBack({ design, name = "Sophie Laurent", numberless = true, className = "" }: { design: Design; name?: string; numberless?: boolean; className?: string }) {
  const look = LOOKS[design];
  return (
    <div
      className={`relative aspect-[1.586] w-full overflow-hidden rounded-[4.6%/7.3%] [container-type:inline-size] ${className}`}
      style={{ background: `${NOISE}, ${look.back}`, boxShadow: "inset 0 0 0 1px rgba(255,255,255,.12)" }}
    >
      <span className="absolute inset-x-0 top-[13%] h-[17%] bg-black/70" />
      <span className="absolute font-medium tracking-[0.04em] uppercase" style={{ left: "7%", top: "44%", fontSize: "5cqw", color: look.ink }}>
        {name}
      </span>
      {numberless ? (
        <span className="absolute" style={{ left: "7%", top: "57%", fontSize: "3.1cqw", color: look.ink, opacity: 0.7 }}>
          Card details live in the Revolut app
        </span>
      ) : (
        <span className="absolute font-mono tracking-[0.12em]" style={{ left: "7%", top: "57%", fontSize: "4.4cqw", color: look.ink }}>
          4532 •••• •••• 2741 &nbsp; 08/30
        </span>
      )}
      <span className="absolute font-semibold tracking-[-0.04em]" style={{ left: "7%", bottom: "9%", fontSize: "4.6cqw", color: look.ink, opacity: 0.85 }}>
        Revolut
      </span>
      <span className="absolute font-black italic" style={{ right: "7%", bottom: "9%", fontSize: "6cqw", color: look.ink }}>
        VISA
      </span>
    </div>
  );
}
