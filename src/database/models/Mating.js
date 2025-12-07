import { Model } from '@nozbe/watermelondb';
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators';

export default class Mating extends Model {
  static table = 'matings';
  static associations = {
    rabbits: { type: 'belongs_to', key: 'male_id' },
    litters: { type: 'has_many', foreignKey: 'mating_id' },
  };

  @field('male_id') maleId;
  @field('female_id') femaleId;
  @date('mating_date') matingDate;
  @date('expected_birth_date') expectedBirthDate;
  @date('actual_birth_date') actualBirthDate;
  @field('status') status;
  @field('notes') notes;
  @field('is_synced') isSynced;
  @readonly @date('created_at') createdAt;
  @readonly @date('updated_at') updatedAt;

  @relation('rabbits', 'male_id') male;
  @relation('rabbits', 'female_id') female;
}
