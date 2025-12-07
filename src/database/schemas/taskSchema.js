import { tableSchema } from '@nozbe/watermelondb';

export const taskSchema = tableSchema({
  name: 'tasks',
  columns: [
    { name: 'title', type: 'string' },
    { name: 'description', type: 'string', isOptional: true },
    { name: 'task_type', type: 'string' }, // 'feeding', 'cleaning', 'treatment', 'vaccination', 'other'
    { name: 'due_date', type: 'number' }, // timestamp
    { name: 'priority', type: 'string' }, // 'low', 'medium', 'high'
    { name: 'status', type: 'string' }, // 'pending', 'completed', 'cancelled'
    { name: 'recurrence', type: 'string' }, // 'none', 'daily', 'weekly', 'monthly'
    { name: 'rabbit_id', type: 'string', isOptional: true, isIndexed: true },
    { name: 'completed_at', type: 'number', isOptional: true },
    { name: 'is_synced', type: 'boolean' },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
  ],
});
