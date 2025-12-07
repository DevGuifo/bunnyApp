import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { schema } from './schemas';
import Rabbit from './models/Rabbit';
import Mating from './models/Mating';
import Litter from './models/Litter';
import Task from './models/Task';
import Event from './models/Event';
import Goal from './models/Goal';

const adapter = new SQLiteAdapter({
  schema,
  jsi: true, // Active JSI pour de meilleures performances
  onSetUpError: error => {
    console.error('Database setup error:', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: [
    Rabbit,
    Mating,
    Litter,
    Task,
    Event,
    Goal,
  ],
});
