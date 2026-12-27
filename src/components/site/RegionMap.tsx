import { useState, type CSSProperties } from "react";
import { RADIUS_OPTIONS, TOWNS, distanceKm, type Town } from "@/content/region";

const GAP = 2.4;

const labelPosition = ({ x, y, side }: Town) => {
  switch (side) {
    case "left":
      return { x: x - GAP, y, textAnchor: "end", dominantBaseline: "central" } as const;
    case "top":
      return { x, y: y - GAP, textAnchor: "middle", dominantBaseline: "auto" } as const;
    case "bottom":
      return { x, y: y + GAP, textAnchor: "middle", dominantBaseline: "hanging" } as const;
    default:
      return { x: x + GAP, y, textAnchor: "start", dominantBaseline: "central" } as const;
  }
};

const countWithin = (km: number) => TOWNS.filter((town) => distanceKm(town) <= km).length;

/**
 * Mapa de Umuarama e região: a pessoa escolhe o raio e vê quais cidades o anúncio alcança.
 * O mapa e os botões ficam em lugares diferentes da grade .ap-region.
 */
export const RegionMap = () => {
  const [km, setKm] = useState(50);
  const option = RADIUS_OPTIONS.find((item) => item.km === km) ?? RADIUS_OPTIONS[0];

  return (
    <>
      <svg className="ap-map aa-late" viewBox="-86 -86 172 172" role="img" aria-label={`Mapa de Umuarama e região com raio de ${km} km`}>
        {RADIUS_OPTIONS.map((item) => (
          <circle key={item.km} className="ap-map-ring" r={item.km} />
        ))}
        <circle className="ap-map-reach" r={1} style={{ "--km": km } as CSSProperties} />
        {/* A chave nova faz o pulso sair de novo quando a pessoa troca o raio. */}
        <circle key={km} className="ap-map-ping" r={1} style={{ "--km": km } as CSSProperties} />
        {TOWNS.map((town) => (
          <g
            key={town.name}
            className={distanceKm(town) <= km ? "ap-town in" : "ap-town"}
            style={{ "--km-town": Math.round(distanceKm(town)) } as CSSProperties}
          >
            <circle cx={town.x} cy={town.y} r={0.95} />
            {town.label && (
              <text className={town.label === "wide" ? "ap-wide" : undefined} {...labelPosition(town)}>
                {town.name}
              </text>
            )}
          </g>
        ))}
        <g className="ap-town-home">
          <circle r={2.1} />
          <text x={0} y={-4.2} textAnchor="middle">Umuarama</text>
        </g>
      </svg>

      <div className="ap-map-control">
        <fieldset className="ap-radius">
          <legend>Até onde o seu cliente vem?</legend>
          <div>
            {RADIUS_OPTIONS.map((item) => (
              <label key={item.km}>
                <input type="radio" name="raio" value={item.km} checked={item.km === km} onChange={() => setKm(item.km)} />
                <span>{item.km} km</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="ap-reach" aria-live="polite">
          <b>{countWithin(km)} cidades além de Umuarama</b>, {option.towns}. Costuma servir para {option.goodFor}.
        </p>
        <p className="ap-map-note">Distância em linha reta, a partir do centro de Umuarama.</p>
      </div>
    </>
  );
};
