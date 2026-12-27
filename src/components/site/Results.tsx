// Os números dos clientes: placar, gráfico mês a mês, lista e cartão da página inicial.
// Os números vêm de src/content/clients.ts. O que se move está em src/styles/effects.css.

import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { MONTHS, formatNumber, totalOf, type Client, type MonthResult } from "@/content/clients";
import "@/styles/results.css";

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1);

/** Algarismos que passam antes de parar no certo, um por linha. */
const passing = (digit: number) =>
  `"${Array.from({ length: 9 }, (_, i) => (digit + 1 + i) % 10).join("\\a ")}"`;

/** Número que gira até parar, como placar. O valor certo já está escrito no HTML. */
export const RollingNumber = ({ value }: { value: number }) => (
  <span className="ap-roll" role="img" aria-label={formatNumber(value)}>
    {Array.from(formatNumber(value)).map((char, i) => (
      <span key={i}>
        {char === "." ? char : <span style={css({ "--i": i, "--d": passing(Number(char)) })}>{char}</span>}
      </span>
    ))}
  </span>
);

/** O nome da transição faz o logo ir da lista até a página do cliente. Só pode haver um por página. */
export const ClientLogo = ({ client, size }: { client: Client; size: number }) => (
  <img
    className="ap-logo"
    src={client.logo}
    alt=""
    width={size}
    height={size}
    style={css({ viewTransitionName: `logo${client.page.path.replace(/\//g, "-")}` })}
  />
);

const Arrow = () => (
  <svg className="ap-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

const bestOf = (months: MonthResult[]) => Math.max(...months.map(([, value]) => value));

/** Colunas pequenas, só para ver o movimento. O número de cada mês está na página do cliente. */
const MiniChart = ({ months }: { months: MonthResult[] }) => {
  const best = bestOf(months);
  return (
    <span className="ap-mini" aria-hidden="true">
      {months.map(([month, value]) => (
        <i key={month} className={value === best ? "best" : undefined} style={css({ "--h": `${(value / best) * 100}%` })} />
      ))}
    </span>
  );
};

/** Lista de clientes com o número de cada um. A linha inteira leva para a página do cliente. */
export const ResultList = ({ clients }: { clients: Client[] }) => (
  <ul className="ap-results">
    {clients.map((client) => (
      <li key={client.name} className="ap-line ap-tap aa-rv aa-late">
        <a href={client.page.path}>
          <ClientLogo client={client} size={56} />
          <div className="ap-results-who">
            <h3>{client.name}</h3>
            <p>{client.segment} · {client.city}</p>
          </div>
          <div className="ap-results-number">
            <RollingNumber value={totalOf(client)} />
            <p>{client.result}</p>
          </div>
          <MiniChart months={client.months} />
          <Arrow />
        </a>
      </li>
    ))}
  </ul>
);

/** Cartão da página inicial. */
export const ResultCard = ({ client, index }: { client: Client; index: number }) => (
  <a className="ap-card ap-tap aa-rv aa-late" href={client.page.path} style={css({ "--i": index })}>
    <div className="ap-card-top">
      <ClientLogo client={client} size={50} />
      <div>
        <h3>{client.name}</h3>
        <p>{client.segment}</p>
      </div>
    </div>
    <RollingNumber value={totalOf(client)} />
    <p className="ap-card-label">{client.result}</p>
    <MiniChart months={client.months} />
    <span className="ap-card-more">Ver mês a mês <Arrow /></span>
  </a>
);

interface Score {
  value: number;
  label: string;
  detail: string;
}

/** Placar com os totais. */
export const Scoreboard = ({ items }: { items: Score[] }) => (
  <dl className="ap-score">
    {items.map(({ value, label, detail }) => (
      <div key={label} className="ap-line aa-late">
        <dt>
          {label}
          <small>{detail}</small>
        </dt>
        <dd><RollingNumber value={value} /></dd>
      </div>
    ))}
  </dl>
);

const TICK_STEPS = [10, 20, 25, 50, 100, 200, 250, 500, 1000];

interface MonthChartProps {
  client: Client;
  title: string;
  period: string;
}

/** Gráfico mês a mês. No celular, a pessoa passa o dedo e vê o número de cada mês. */
export const MonthChart = ({ client: { months, unit }, title, period }: MonthChartProps) => {
  const bestValue = bestOf(months);
  const best = months.findIndex(([, value]) => value === bestValue);
  const [selected, setSelected] = useState(best);

  const step = TICK_STEPS.find((size) => bestValue / size < 4) ?? bestValue;
  const ticks = Array.from({ length: Math.floor(bestValue / step) }, (_, i) => (i + 1) * step);

  const select = (index: number) => setSelected(Math.min(months.length - 1, Math.max(0, index)));

  const onPointer = (event: PointerEvent<HTMLElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    select(Math.floor(((event.clientX - left) / width) * months.length));
  };

  const onKey = (event: KeyboardEvent) => {
    const target = {
      ArrowLeft: selected - 1,
      ArrowDown: selected - 1,
      ArrowRight: selected + 1,
      ArrowUp: selected + 1,
      Home: 0,
      End: months.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target);
  };

  const [month, value, note] = months[selected];
  const monthName = capitalize(MONTHS[month]);

  return (
    <figure className="ap-chart">
      <figcaption>
        <h2>{title}</h2>
        <p>{period}</p>
      </figcaption>

      <p className="ap-chart-read">
        <b>{formatNumber(value)}</b>
        <span>
          {monthName}
          {selected === best ? ", o melhor mês" : note && `, ${note}`}
        </span>
      </p>

      <div className="ap-chart-area">
        <div className="ap-chart-lines" aria-hidden="true">
          {ticks.map((tick) => (
            <i key={tick} data-tick={formatNumber(tick)} style={{ bottom: `${(tick / bestValue) * 100}%` }} />
          ))}
        </div>
        <div
          className="ap-plot aa-late"
          role="slider"
          tabIndex={0}
          aria-label={title}
          aria-valuemin={1}
          aria-valuemax={months.length}
          aria-valuenow={selected + 1}
          aria-valuetext={`${monthName}${note ? `, ${note}` : ""}: ${formatNumber(value)} ${unit}`}
          onPointerDown={onPointer}
          onPointerMove={onPointer}
          onPointerLeave={(event) => event.pointerType === "mouse" && setSelected(best)}
          onKeyDown={onKey}
        >
          {months.map(([name, amount], i) => (
            <div key={name} className={i === selected ? "on" : undefined} data-month={name} style={css({ "--i": i })}>
              <span style={{ height: `${(amount / bestValue) * 100}%` }}><i /></span>
            </div>
          ))}
        </div>
      </div>

      <details>
        <summary>Ver os números em tabela</summary>
        <table>
          <tbody>
            {months.map(([name, amount, detail]) => (
              <tr key={name}>
                <th scope="row">{capitalize(MONTHS[name])}{detail && <small>, {detail}</small>}</th>
                <td>{formatNumber(amount)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">Total</th>
              <td>{formatNumber(months.reduce((sum, [, amount]) => sum + amount, 0))}</td>
            </tr>
          </tfoot>
        </table>
      </details>
    </figure>
  );
};

const inThousands = (value: number) => `${(value / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil`;

/** Tamanho do perfil em cada data, em barras deitadas. O número é arredondado: "8,1 mil". */
export const Bars = ({ items }: { items: [date: string, value: number][] }) => {
  const largest = Math.max(...items.map(([, value]) => value));
  return (
    <dl className="ap-bars aa-late">
      {items.map(([date, value], i) => (
        <div key={date}>
          <dt>{date}</dt>
          <dd>
            <i style={css({ "--i": i, "--share": value / largest })} />
            {inThousands(value)}
          </dd>
        </div>
      ))}
    </dl>
  );
};
