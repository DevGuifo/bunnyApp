import { appSchema } from '@nozbe/watermelondb';
import { rabbitSchema } from './rabbitSchema';
import { matingSchema } from './matingSchema';
import { litterSchema } from './litterSchema';
import { taskSchema } from './taskSchema';
import { eventSchema } from './eventSchema';

export const schema = appSchema({
  version: 1,
  tables: [
    rabbitSchema,
    matingSchema,
    litterSchema,
    taskSchema,
    eventSchema,
  ],
});
