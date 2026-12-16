import type { CSSProperties } from "react";

type Props = {
  text: string;
  /** класс на каждую букву, по нему ищет GSAP */
  charClass: string;
  className?: string;
  style?: CSSProperties;
};

/** Делит текст на буквы внутри overflow-hidden маски, чтобы они «выезжали» снизу. */
export function SplitChars({ text, charClass, className = "", style }: Props) {
  return (
    // маска прячет буквы только снизу: по бокам запас 0.12em (и такой же отрицательный отступ, чтобы раскладка не сдвигалась),
    // иначе у крайних букв обрезаются выступающие углы (например, правая ножка «A» при плотной разрядке)
    <span className={`-mx-[0.12em] inline-flex overflow-hidden px-[0.12em] ${className}`} style={style} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span key={i} aria-hidden className={`inline-block will-change-transform ${charClass}`}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}
