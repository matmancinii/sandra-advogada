import { delay } from "../lib/style";

interface ArtProps {
  className?: string;
}

/**
 * Arte em linhas do monograma, usada como elemento gráfico da identidade.
 * As linhas são desenhadas uma única vez na abertura da página.
 */
export function HeroArt({ className = "" }: ArtProps) {
  const strokes: { d: string; w: number; o: number }[] = [
    { d: "M150 150 L420 192", w: 1.5, o: 0.85 },
    { d: "M236 208 L350 194", w: 1, o: 0.5 },
    { d: "M118 236 L136 372", w: 1.5, o: 0.8 },
    { d: "M505 232 L526 420", w: 1.5, o: 0.8 },
    { d: "M168 446 L340 470", w: 1.5, o: 0.85 },
    { d: "M290 414 L470 398", w: 1, o: 0.5 },
  ];

  return (
    <svg viewBox="0 0 640 640" fill="none" className={className} aria-hidden="true" focusable="false">
      <g stroke="#d9985a" strokeLinecap="round">
        <circle cx="320" cy="320" r="228" strokeOpacity="0.16" />
        <circle cx="320" cy="320" r="146" strokeOpacity="0.26" />
        <path className="draw" pathLength={1} d="M96 590 L560 64" strokeOpacity="0.28" style={delay(300)} />
        {strokes.map((s, i) => (
          <path
            key={s.d}
            className="draw"
            pathLength={1}
            d={s.d}
            strokeWidth={s.w}
            strokeOpacity={s.o}
            style={delay(500 + i * 170)}
          />
        ))}
      </g>
      <text
        x="320"
        y="352"
        textAnchor="middle"
        fill="#d9985a"
        fontFamily="'Instrument Serif', 'Times New Roman', serif"
        fontStyle="italic"
        fontSize="110"
      >
        SA
      </text>
    </svg>
  );
}

/** Arte do painel da seção Sobre: linhas finas sobre fundo vinho e monograma ao fundo. */
export function PanelArt({ className = "" }: ArtProps) {
  const lines = [
    "M40 120 L250 180",
    "M70 70 L330 130",
    "M40 270 L360 200",
    "M120 90 L90 290",
    "M240 60 L320 330",
    "M20 330 L400 290",
    "M60 210 L200 330",
    "M360 130 L300 280",
  ];

  return (
    <svg viewBox="0 0 420 560" fill="none" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <g stroke="#d9985a" strokeLinecap="round">
        <path d="M14 56 V504 M406 56 V504 M14 504 H406" strokeOpacity="0.16" />
        {lines.map((d, i) => (
          <path key={d} d={d} strokeWidth="1" strokeOpacity={i % 3 === 0 ? 0.4 : 0.26} />
        ))}
      </g>
      <text
        x="318"
        y="262"
        textAnchor="middle"
        fill="#d9985a"
        fillOpacity="0.34"
        fontFamily="'Instrument Serif', 'Times New Roman', serif"
        fontStyle="italic"
        fontSize="104"
      >
        SA
      </text>
    </svg>
  );
}
