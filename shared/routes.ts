import { z } from 'zod';
import { chapters, insertChapterSchema } from './schema';

export const api = {
  chapters: {
    list: {
      method: 'GET' as const,
      path: '/api/chapters' as const,
      responses: {
        200: z.array(z.custom<typeof chapters.$inferSelect>()),
      },
    },
  },
};
