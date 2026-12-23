import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
export const getWorkspace = createServerFn({ method: 'GET' })
 .inputValidator(z.object({ tab: z.string(), page: z.number().int().min(1), start: z.string(), end: z.string() }))
 .handler(async ({ data }) => {
   const { readWorkspace } = await import('./business.server');
   return readWorkspace(data);
 });
