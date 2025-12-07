import { Model } from '@nozbe/watermelondb';
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators';

export default class Litter extends Model {
  static table = 'litters';
  static associations = {
    matings: { type: 'belongs_to', key: 'mating_id' },
  };

  @field('mating_id') matingId;
  @date('birth_date') birthDate;
  @field('total_born') totalBorn;
  @field('alive_count') aliveCount;
  @field('dead_count') deadCount;
  @date('weaning_date') weaningDate;
  @field('notes') notes;
  @field('is_synced') isSynced;
  @readonly @date('created_at') createdAt;
  @readonly @date('updated_at') updatedAt;

  @relation('matings', 'mating_id') mating;
}
