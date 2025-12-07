import { tableSchema } from '@nozbe/watermelondb';

export const eventSchema = tableSchema({
  name: 'events',
  columns: [
    { name: 'rabbit_id', type: 'string', isIndexed: true },
    { name: 'event_type', type: 'string' }, // 'birth', 'death', 'sale', 'treatment', 'vaccination', 'weight', 'other'
    { name: 'event_date', type: 'number' }, // timestamp
    { name: 'description', type: 'string', isOptional: true },
    { name: 'value', type: 'string', isOptional: true },
    { name: 'is_synced', type: 'boolean' },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
  ],
});
