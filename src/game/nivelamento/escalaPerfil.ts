/**
 * Escala do perfil levantado da tela de resultado (spec 002 US2). Perfis topográficos exageram a escala vertical;
 * sem limite, o quadro esticaria ondulações de centímetros até parecerem morros, e o desenho deixaria de
 * corresponder ao terreno da fase. O exagero fica limitado e é informado na legenda.
 */

/** Exagero vertical máximo do perfil (apresentação; não é regra topográfica). */
export const EXAGERO_MAX_PERFIL = 10;

export interface EscalaPerfil {
  /** Intervalo de cotas desenhado (m). */
  readonly za: number;
  readonly zb: number;
  /** Escala vertical ÷ escala horizontal. */
  readonly exagero: number;
}

export function escalaPerfil(e: {
  readonly xa: number;
  readonly xb: number;
  readonly za: number;
  readonly zb: number;
  readonly largura: number;
  readonly altura: number;
}): EscalaPerfil {
  const pxPorMetroX = e.largura / (e.xb - e.xa);
  const spanMin = e.altura / (pxPorMetroX * EXAGERO_MAX_PERFIL);
  const span = e.zb - e.za;
  if (span >= spanMin) return { za: e.za, zb: e.zb, exagero: e.altura / span / pxPorMetroX };
  const meio = (e.za + e.zb) / 2;
  return { za: meio - spanMin / 2, zb: meio + spanMin / 2, exagero: EXAGERO_MAX_PERFIL };
}
