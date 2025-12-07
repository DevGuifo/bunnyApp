import { Model } from '@nozbe/watermelondb';
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators';

export default class Event extends Model {
  static table = 'events';
  static associations = {
    rabbits: { type: 'belongs_to', key: 'rabbit_id' },
  };

  @field('rabbit_id') rabbitId;
  @field('event_type') eventType;
  @date('event_date') eventDate;
  @field('description') description;
  @field('value') value;
  @field('is_synced') isSynced;
  @readonly @date('created_at') createdAt;
  @readonly @date('updated_at') updatedAt;

  @relation('rabbits', 'rabbit_id') rabbit;
}
