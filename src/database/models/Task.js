import { Model } from '@nozbe/watermelondb';
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators';

export default class Task extends Model {
  static table = 'tasks';
  static associations = {
    rabbits: { type: 'belongs_to', key: 'rabbit_id' },
  };

  @field('title') title;
  @field('description') description;
  @field('task_type') taskType;
  @date('due_date') dueDate;
  @field('priority') priority;
  @field('status') status;
  @field('recurrence') recurrence;
  @field('rabbit_id') rabbitId;
  @date('completed_at') completedAt;
  @field('is_synced') isSynced;
  @readonly @date('created_at') createdAt;
  @readonly @date('updated_at') updatedAt;

  @relation('rabbits', 'rabbit_id') rabbit;
}
