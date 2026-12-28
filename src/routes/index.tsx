import { ClientOnly, createFileRoute } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { getWorkspace } from '@/lib/business.functions';
import { periodDates } from '@/lib/business';
import { Workspace } from '@/components/workspace';
const searchSchema = z.object({ tab: z.string().optional(), period: z.string().optional(), page: z.number().optional(), offset: z.number().optional() });
const options = (s: z.infer<typeof searchSchema>) => queryOptions({ queryKey: ['workspace', s], queryFn: () => getWorkspace({ data: { tab: s.tab ?? 'dashboard', page: Math.max(1, s.page ?? 1), ...(() => { const d = periodDates(s.period ?? 'month', s.offset ?? 0); return { start: d.start, end: d.end }; })() } }) });
export const Route = createFileRoute('/')({
 validateSearch: searchSchema,
 loaderDeps: ({ search }) => search,
 loader: ({ context, deps }) => context.queryClient.ensureQueryData(options(deps)),
 head: () => ({ meta: [{ title: 'Susurros del Padre · Mi negocio' }, { name: 'description', content: 'Lleva tus ventas, clientes, materiales y finanzas en un solo lugar.' }, { property: 'og:title', content: 'Susurros del Padre · Mi negocio' }, { property: 'og:description', content: 'Cada detalle cuenta. Gestiona tus ventas y costos.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Index,
 errorComponent: ({ error, reset }) => <div className="p-10"><h1>No se pudieron cargar tus registros</h1><p>{error instanceof Error ? error.message : "Intenta nuevamente."}</p><button onClick={reset} className="primary-button mt-4">Reintentar</button></div>,
 notFoundComponent: () => <p>Página no encontrada.</p>,
});
function Index() { const search = Route.useSearch(); const { data } = useSuspenseQuery(options(search)); return <ClientOnly fallback={<div className="min-h-screen bg-background p-10 text-primary">Preparando tu espacio…</div>}><Workspace data={data} search={search} /></ClientOnly>; }
