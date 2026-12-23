import { describe, expect, it } from 'vitest';
import { initialMaterials, materialCost, adjustedPrice, grossMargin } from '@/lib/business';
describe('Reglas del negocio', () => {
 it('calcula materiales por cantidad y costo unitario', () => { expect(materialCost(initialMaterials)).toBe(14275.5); });
 it('conserva margen al cambiar costos', () => { expect(adjustedPrice(28551, 14275.5, 42500, 'margin')).toBe(85000); });
 it('conserva utilidad en pesos', () => { expect(adjustedPrice(15275.5, 14275.5, 42500, 'profit')).toBe(43500); });
 it('permite precio manual', () => { expect(adjustedPrice(15275.5, 14275.5, 42500, 'manual')).toBe(42500); });
 it('calcula margen sobre venta, no sobre costo', () => { expect(grossMargin(42500, 14275.5)).toBeCloseTo(66.410588); });
});
