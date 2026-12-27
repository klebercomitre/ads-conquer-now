// Cidades até 80 km de Umuarama. x e y são a distância em km a partir do centro
// (x cresce para o leste, y cresce para o sul). Fonte das coordenadas: IBGE.

export interface Town {
  name: string;
  x: number;
  y: number;
  /** "all": nome aparece sempre. "wide": só em tela larga. Sem label: só o ponto. */
  label?: "all" | "wide";
  /** Lado em que o nome fica em relação ao ponto. */
  side?: "left" | "right" | "top" | "bottom";
}

export const TOWNS: Town[] = [
  { name: "Perobal", x: -9.12, y: 14.38, label: "all", side: "right" },
  { name: "Xambrê", x: -17.13, y: -3.24, label: "all", side: "left" },
  { name: "Maria Helena", x: 11.70, y: -16.65, label: "all", side: "right" },
  { name: "Cafezal do Sul", x: -19.55, y: 15.01, label: "wide", side: "left" },
  { name: "Cruzeiro do Oeste", x: 24.70, y: 1.61, label: "all", side: "bottom" },
  { name: "Alto Piquiri", x: -12.18, y: 28.56, label: "wide", side: "bottom" },
  { name: "Mariluz", x: 17.97, y: 27.06, label: "wide", side: "left" },
  { name: "Pérola", x: -36.96, y: 4.31, label: "all", side: "bottom" },
  { name: "Ivaté", x: -4.96, y: -39.85, label: "wide", side: "left" },
  { name: "Nova Olímpia", x: 23.49, y: -32.82, label: "wide", side: "left" },
  { name: "Douradina", x: 2.89, y: -42.80, label: "all", side: "top" },
  { name: "Moreira Sales", x: 31.47, y: 31.76, label: "wide", side: "right" },
  { name: "Tapejara", x: 45.46, y: -3.72, label: "all", side: "left" },
  { name: "Tuneiras do Oeste", x: 45.07, y: 11.10 },
  { name: "Iporã", x: -39.20, y: 27.04, label: "all", side: "right" },
  { name: "Esperança Nova", x: -49.97, y: -4.56 },
  { name: "Icaraíma", x: -30.10, y: -41.24, label: "all", side: "left" },
  { name: "Brasilândia do Sul", x: -21.04, y: 48.07 },
  { name: "Goioerê", x: 29.95, y: 46.50, label: "all", side: "right" },
  { name: "Tapira", x: 25.70, y: -49.60 },
  { name: "São Jorge do Patrocínio", x: -57.21, y: 0.01 },
  { name: "Cidade Gaúcha", x: 38.43, y: -43.14 },
  { name: "Formosa do Oeste", x: 0.88, y: 58.88 },
  { name: "Altônia", x: -58.54, y: 12.38, label: "all", side: "left" },
  { name: "Quarto Centenário", x: 24.75, y: 56.94 },
  { name: "Francisco Alves", x: -53.40, y: 33.58 },
  { name: "Rondon", x: 56.55, y: -39.21 },
  { name: "Janiópolis", x: 54.97, y: 41.75 },
  { name: "Jesuítas", x: -6.56, y: 68.75 },
  { name: "Rancho Alegre D'Oeste", x: 36.98, y: 60.19 },
  { name: "Indianópolis", x: 63.36, y: -32.04 },
  { name: "Guaporema", x: 55.29, y: -47.20 },
  { name: "Iracema do Oeste", x: -3.31, y: 73.46 },
  { name: "Cianorte", x: 72.79, y: -11.57, label: "all", side: "top" },
  { name: "Assis Chateaubriand", x: -20.37, y: 72.42 },
  { name: "Boa Esperança", x: 53.99, y: 53.60 },
  { name: "Santa Mônica", x: 21.46, y: -73.11 },
  { name: "Querência do Norte", x: -16.66, y: -75.80 },
  { name: "Palotina", x: -52.74, y: 58.05, label: "all", side: "bottom" },
  { name: "São Tomé", x: 74.42, y: -25.46 },
  { name: "Mirador", x: 55.58, y: -56.67 },
  { name: "Farol", x: 70.89, y: 36.89 },
];

export interface RadiusOption {
  km: number;
  /** Frase com exemplos de cidade que entram nesse raio. */
  towns: string;
  /** Tipo de negócio que costuma usar esse raio. */
  goodFor: string;
}

export const RADIUS_OPTIONS: RadiusOption[] = [
  {
    km: 25,
    towns: "Perobal, Xambrê, Maria Helena, Cafezal do Sul e Cruzeiro do Oeste",
    goodFor: "restaurante, salão, academia e loja de bairro",
  },
  {
    km: 50,
    towns: "como Pérola, Douradina, Tapejara e Iporã",
    goodFor: "loja de roupa, clínica, móveis e conserto de celular",
  },
  {
    km: 80,
    towns: "como Cianorte, Goioerê, Altônia e Palotina",
    goodFor: "energia solar, carro, festa grande e show",
  },
];

export const distanceKm = ({ x, y }: Pick<Town, "x" | "y">) => Math.hypot(x, y);
