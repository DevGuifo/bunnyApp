import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export default class Goal extends Model {
  static table = 'goals';

  @field('title') title;
  @field('description') description;
  @field('target_value') targetValue;
  @field('current_value') currentValue;
  @field('goal_type') goalType;
  @date('deadline') deadline;
  @field('status') status;
  @field('is_synced') isSynced;
  @readonly @date('created_at') createdAt;
  @readonly @date('updated_at') updatedAt;

  /**
   * Calcule le pourcentage de progression
   */
  get progressPercentage() {
    if (this.targetValue === 0) return 0;
    return Math.min(100, Math.round((this.currentValue / this.targetValue) * 100));
  }

  /**
   * Vérifie si l'objectif est atteint
   */
  get isCompleted() {
    return this.currentValue >= this.targetValue;
  }

  /**
   * Vérifie si l'objectif est en retard
   */
  get isOverdue() {
    if (this.status === 'completed' || this.status === 'cancelled') return false;
    return new Date() > this.deadline;
  }
}

