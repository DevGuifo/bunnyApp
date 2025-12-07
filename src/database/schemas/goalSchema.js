import { tableSchema } from '@nozbe/watermelondb';

export const goalSchema = tableSchema({
  name: 'goals',
  columns: [
    { name: 'title', type: 'string' },
    { name: 'description', type: 'string', isOptional: true },
    { name: 'target_value', type: 'number' },
    { name: 'current_value', type: 'number' },
    { name: 'goal_type', type: 'string' }, // 'rabbit_count', 'reproduction', 'sales', 'other'
    { name: 'deadline', type: 'number' }, // timestamp
    { name: 'status', type: 'string' }, // 'active', 'completed', 'cancelled'
    { name: 'is_synced', type: 'boolean' },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
  ],
});

