import { tableSchema } from '@nozbe/watermelondb';

export const litterSchema = tableSchema({
  name: 'litters',
  columns: [
    { name: 'mating_id', type: 'string', isIndexed: true },
    { name: 'birth_date', type: 'number' }, // timestamp
    { name: 'total_born', type: 'number' },
    { name: 'alive_count', type: 'number' },
    { name: 'dead_count', type: 'number' },
    { name: 'weaning_date', type: 'number' }, // timestamp
    { name: 'notes', type: 'string', isOptional: true },
    { name: 'is_synced', type: 'boolean' },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
  ],
});
