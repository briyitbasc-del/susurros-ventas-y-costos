export type Material = { name: string; quantity: number; unit: string; unitCost: number; supplier: string };
export const initialMaterials: Material[] = [
  { name: 'Frasco de vidrio', quantity: 1, unit: 'unidad', unitCost: 7000, supplier: '' },
  { name: 'Impresión', quantity: 6, unit: 'hojas', unitCost: 300, supplier: '' },
  { name: 'Bolsa kraft', quantity: 1, unit: 'unidad', unitCost: 1500, supplier: '' },
  { name: 'Papel Iris', quantity: 6, unit: 'hojas', unitCost: 220, supplier: '' },
  { name: 'Caja de empaque', quantity: 1, unit: 'unidad', unitCost: 800, supplier: '' },
  { name: 'Cuerda de yute', quantity: 15, unit: 'cm', unitCost: 103, supplier: '' },
  { name: 'Papel adhesivo', quantity: 0.5, unit: 'hoja', unitCost: 500, supplier: '' },
  { name: 'Cinta decorativa', quantity: 21.5, unit: 'cm', unitCost: 2, supplier: '' },
  { name: 'Papel seda', quantity: 0.125, unit: 'pliego', unitCost: 140, supplier: '' },
];
export const money = (n: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
export const materialCost = (materials: Material[]) => materials.reduce((sum, m) => sum + m.quantity * m.unitCost, 0);
export const baseCost = materialCost(initialMaterials);
export function adjustedPrice(cost: number, oldCost: number, price: number, mode: string) {
  if (mode === 'manual') return price;
  if (mode === 'profit') return Math.max(1, Math.round(price + cost - oldCost));
  return oldCost > 0 ? Math.max(1, Math.round(price * cost / oldCost)) : price;
}
export const grossMargin = (price: number, cost: number) => price > 0 ? (price - cost) / price * 100 : 0;
export function periodDates(period: string, offset = 0) {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(start);
  if (period === 'week') { start.setDate(start.getDate() - (start.getDay() + 6) % 7 + offset * 7); end.setTime(start.getTime()); end.setDate(start.getDate() + 6); }
  else { start.setDate(1); start.setMonth(start.getMonth() + offset); end.setTime(start.getTime()); end.setMonth(start.getMonth() + 1); end.setDate(0); }
  const format = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return { start: format(start), end: format(end) };
}
export type Report = { revenue: number; cost: number; units: number; expenses: number; purchases: number; daily: { date: string; revenue: number }[] };
export const emptyReport: Report = { revenue: 0, cost: 0, units: 0, expenses: 0, purchases: 0, daily: [] };
