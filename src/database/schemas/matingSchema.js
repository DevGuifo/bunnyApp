import { tableSchema } from '@nozbe/watermelondb';

export const matingSchema = tableSchema({
  name: 'matings',
  columns: [
    { name: 'male_id', type: 'string', isIndexed: true },
    { name: 'female_id', type: 'string', isIndexed: true },
    { name: 'mating_date', type: 'number' }, // timestamp
    { name: 'expected_birth_date', type: 'number' }, // timestamp
    { name: 'actual_birth_date', type: 'number', isOptional: true },
    { name: 'status', type: 'string' }, // 'planned', 'pregnant', 'completed', 'failed'
    { name: 'notes', type: 'string', isOptional: true },
    { name: 'is_synced', type: 'boolean' },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
  ],
});
