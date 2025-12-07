import { tableSchema } from '@nozbe/watermelondb';

export const rabbitSchema = tableSchema({
  name: 'rabbits',
  columns: [
    { name: 'name', type: 'string' },
    { name: 'sex', type: 'string' }, // 'male' ou 'female'
    { name: 'breed', type: 'string' },
    { name: 'color', type: 'string' },
    { name: 'birth_date', type: 'number' }, // timestamp
    { name: 'acquisition_date', type: 'number' }, // timestamp
    { name: 'status', type: 'string' }, // 'active', 'sold', 'dead', 'retired'
    { name: 'photo_uri', type: 'string', isOptional: true },
    { name: 'photo_url', type: 'string', isOptional: true },
    { name: 'mother_id', type: 'string', isOptional: true, isIndexed: true },
    { name: 'father_id', type: 'string', isOptional: true, isIndexed: true },
    { name: 'notes', type: 'string', isOptional: true },
    { name: 'is_synced', type: 'boolean' },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
  ],
});
