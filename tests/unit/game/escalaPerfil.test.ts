import { describe, expect, it } from 'vitest';
import { EXAGERO_MAX_PERFIL, escalaPerfil } from '../../../src/game/nivelamento/escalaPerfil.ts';

describe('escalaPerfil (perfil levantado da tela de resultado)', () => {
  it('limita o exagero vertical: ondulações de centímetros não viram morros', () => {
    // 220 m de extensão e 0,5 m de desnível num quadro de 320 × 70.
    const e = escalaPerfil({ xa: 0, xb: 220, za: 100, zb: 100.5, largura: 320, altura: 70 });
    expect(e.exagero).toBeCloseTo(EXAGERO_MAX_PERFIL, 9);
    // O intervalo de cotas cresce em torno do centro, mantendo o terreno no meio do quadro.
    expect((e.za + e.zb) / 2).toBeCloseTo(100.25, 9);
    expect(e.zb - e.za).toBeGreaterThan(0.5);
  });

  it('mantém o intervalo quando o exagero natural já está abaixo do limite', () => {
    const e = escalaPerfil({ xa: 0, xb: 300, za: 100, zb: 160, largura: 320, altura: 70 });
    expect(e.za).toBe(100);
    expect(e.zb).toBe(160);
    expect(e.exagero).toBeCloseTo(70 / 60 / (320 / 300), 9);
  });

  it('aceita terreno sem desnível nenhum (exagero no limite, intervalo não nulo)', () => {
    const e = escalaPerfil({ xa: 0, xb: 200, za: 100, zb: 100, largura: 320, altura: 70 });
    expect(e.zb - e.za).toBeGreaterThan(0);
    expect(e.exagero).toBeCloseTo(EXAGERO_MAX_PERFIL, 9);
  });
});
