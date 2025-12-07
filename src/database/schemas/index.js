import { appSchema } from '@nozbe/watermelondb';
import { rabbitSchema } from './rabbitSchema';
import { matingSchema } from './matingSchema';
import { litterSchema } from './litterSchema';
import { taskSchema } from './taskSchema';
import { eventSchema } from './eventSchema';
import { goalSchema } from './goalSchema';

export const schema = appSchema({
  version: 2, // Incrémenter la version pour la migration
  tables: [
    rabbitSchema,
    matingSchema,
    litterSchema,
    taskSchema,
    eventSchema,
    goalSchema,
  ],
});
