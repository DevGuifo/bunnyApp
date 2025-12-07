import { Model } from '@nozbe/watermelondb';
import { field, date, readonly, children } from '@nozbe/watermelondb/decorators';

export default class Rabbit extends Model {
  static table = 'rabbits';
  static associations = {
    events: { type: 'has_many', foreignKey: 'rabbit_id' },
    matings_as_male: { type: 'has_many', foreignKey: 'male_id' },
    matings_as_female: { type: 'has_many', foreignKey: 'female_id' },
  };

  @field('name') name;
  @field('sex') sex;
  @field('breed') breed;
  @field('color') color;
  @date('birth_date') birthDate;
  @date('acquisition_date') acquisitionDate;
  @field('status') status;
  @field('photo_uri') photoUri;
  @field('photo_url') photoUrl;
  @field('mother_id') motherId;
  @field('father_id') fatherId;
  @field('notes') notes;
  @field('is_synced') isSynced;
  @readonly @date('created_at') createdAt;
  @readonly @date('updated_at') updatedAt;

  @children('events') events;
}
