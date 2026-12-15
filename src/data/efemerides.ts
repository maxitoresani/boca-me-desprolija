import contenido from "./bocaContenido.json";

export interface EfemerideItem {
  id: string;
  month: number;
  day: number;
  title: string;
  description: string;
  year?: number;
  fullDate: string;
  category: string;
  context: string;
  campaignSummary?: string | null;
  coach?: string | null;
  lineup?: string[] | null;
  curiousFact?: string | null;
}

export const BOCA_EFEMERIDES: EfemerideItem[] = contenido.efemerides.map((ef) => ({
  id: ef.id,
  month: ef.mes,
  day: ef.dia,
  title: ef.titulo,
  description: ef.resena_breve,
  year: ef.anio,
  fullDate: ef.fecha_completa,
  category: ef.categoria,
  context: ef.desarrollo_completo.historia_y_contexto,
  campaignSummary: ef.desarrollo_completo.resena_campana,
  coach: ef.desarrollo_completo.cuerpo_tecnico,
  lineup: ef.desarrollo_completo.plantel_campeon,
  curiousFact: ef.desarrollo_completo.dato_curioso,
}));

export function getTodayEfemeride(date = new Date()): EfemerideItem | null {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  return BOCA_EFEMERIDES.find((e) => e.month === m && e.day === d) ?? null;
}
