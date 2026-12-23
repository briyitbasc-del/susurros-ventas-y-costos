import { getRequest } from '@tanstack/react-start/server';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { emptyReport, initialMaterials, type Material, type Report } from './business';
export async function readWorkspace(input: { tab: string; page: number; start: string; end: string }) {
 const empty = { userId: '', email: '', materials: initialMaterials, price: 42500, mode: 'margin', report: emptyReport, rows: [] as Record<string, string | number | null>[], count: 0 };
 const auth = getRequest().headers.get('authorization');
 if (!auth?.startsWith('Bearer ')) return empty;
 const url = process.env['SUPABASE_URL']; const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
 if (!url || !key) throw new Error('No se pudo conectar con tus registros.');
 const client = createClient<Database>(url, key, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } });
 const { data: userData, error: authError } = await client.auth.getUser(auth.slice(7));
 if (authError || !userData.user) return empty;
 const { data: settings, error: settingsError } = await client.from('product_settings').select('*').maybeSingle();
 const { data: report, error: reportError } = await client.rpc('business_report', { start_date: input.start, end_date: input.end });
 if (settingsError || reportError) throw new Error('No se pudieron cargar tus registros. Intenta nuevamente.');
 const table = input.tab === 'clients' ? 'customers' : input.tab === 'purchases' ? 'purchases' : input.tab === 'expenses' ? 'expenses' : 'sales';
 let query = client.from(table).select('*', { count: 'exact' }).order('created_at', { ascending: false }).order('id');
 if (table !== 'customers') query = query.gte('date', input.start).lte('date', input.end);
 const offset = (input.page - 1) * 10;
 const rows: Record<string, string | number | null>[] = []; let count = 0;
 while (rows.length < 10) {
   const { data, error, count: total } = await query.range(offset + rows.length, offset + 9);
   if (error) throw new Error('No se pudo cargar el listado.');
   count = total ?? 0;
   if (!data?.length) break;
   rows.push(...data as Record<string, string | number | null>[]);
   if (offset + rows.length >= count) break;
 }
 return { ...empty, userId: userData.user.id, email: userData.user.email ?? '', materials: settings ? settings.materials as unknown as Material[] : initialMaterials, price: settings ? Number(settings.price) : 42500, mode: settings?.pricing_mode ?? 'margin', report: report as unknown as Report, rows, count };
}
