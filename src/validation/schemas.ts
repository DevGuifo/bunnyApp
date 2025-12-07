/**
 * Schémas de validation Yup pour tous les formulaires
 */

import * as yup from 'yup';

/**
 * Schéma de validation pour un lapin
 */
export const rabbitSchema = yup.object().shape({
  name: yup
    .string()
    .required('Le nom est obligatoire')
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(50, 'Le nom ne peut pas dépasser 50 caractères'),
  sex: yup
    .string()
    .required('Le sexe est obligatoire')
    .oneOf(['male', 'female'], 'Le sexe doit être "male" ou "female"'),
  breed: yup
    .string()
    .max(50, 'La race ne peut pas dépasser 50 caractères'),
  color: yup
    .string()
    .max(30, 'La couleur ne peut pas dépasser 30 caractères'),
  birthDate: yup
    .date()
    .required('La date de naissance est obligatoire')
    .max(new Date(), 'La date de naissance ne peut pas être dans le futur'),
  acquisitionDate: yup
    .date()
    .max(new Date(), 'La date d\'acquisition ne peut pas être dans le futur'),
  status: yup
    .string()
    .required('Le statut est obligatoire')
    .oneOf(['active', 'sold', 'dead', 'retired'], 'Statut invalide'),
  notes: yup
    .string()
    .max(1000, 'Les notes ne peuvent pas dépasser 1000 caractères'),
  motherId: yup
    .string()
    .nullable(),
  fatherId: yup
    .string()
    .nullable(),
});

/**
 * Schéma de validation pour une tâche
 */
export const taskSchema = yup.object().shape({
  title: yup
    .string()
    .required('Le titre est obligatoire')
    .min(3, 'Le titre doit contenir au moins 3 caractères')
    .max(100, 'Le titre ne peut pas dépasser 100 caractères'),
  description: yup
    .string()
    .max(500, 'La description ne peut pas dépasser 500 caractères'),
  taskType: yup
    .string()
    .required('Le type de tâche est obligatoire')
    .oneOf(['feeding', 'cleaning', 'treatment', 'vaccination', 'other'], 'Type de tâche invalide'),
  dueDate: yup
    .date()
    .required('La date d\'échéance est obligatoire'),
  priority: yup
    .string()
    .required('La priorité est obligatoire')
    .oneOf(['low', 'medium', 'high'], 'Priorité invalide'),
  status: yup
    .string()
    .required('Le statut est obligatoire')
    .oneOf(['pending', 'completed', 'cancelled'], 'Statut invalide'),
  recurrence: yup
    .string()
    .required('La récurrence est obligatoire')
    .oneOf(['none', 'daily', 'weekly', 'monthly'], 'Récurrence invalide'),
  rabbitId: yup
    .string()
    .nullable(),
});

/**
 * Schéma de validation pour un accouplement
 */
export const matingSchema = yup.object().shape({
  maleId: yup
    .string()
    .required('Le mâle est obligatoire'),
  femaleId: yup
    .string()
    .required('La femelle est obligatoire')
    .test('different', 'Le mâle et la femelle doivent être différents', function(value) {
      return value !== this.parent.maleId;
    }),
  matingDate: yup
    .date()
    .required('La date d\'accouplement est obligatoire')
    .max(new Date(), 'La date ne peut pas être dans le futur'),
  expectedBirthDate: yup
    .date()
    .required('La date prévue de mise bas est obligatoire'),
  status: yup
    .string()
    .required('Le statut est obligatoire')
    .oneOf(['planned', 'pregnant', 'completed', 'failed'], 'Statut invalide'),
  notes: yup
    .string()
    .max(500, 'Les notes ne peuvent pas dépasser 500 caractères'),
});

/**
 * Schéma de validation pour une portée
 */
export const litterSchema = yup.object().shape({
  matingId: yup
    .string()
    .required('L\'accouplement est obligatoire'),
  birthDate: yup
    .date()
    .required('La date de naissance est obligatoire')
    .max(new Date(), 'La date ne peut pas être dans le futur'),
  totalBorn: yup
    .number()
    .required('Le nombre total né est obligatoire')
    .min(0, 'Le nombre ne peut pas être négatif')
    .integer('Le nombre doit être un entier'),
  aliveCount: yup
    .number()
    .required('Le nombre de vivants est obligatoire')
    .min(0, 'Le nombre ne peut pas être négatif')
    .integer('Le nombre doit être un entier')
    .test('max', 'Le nombre de vivants ne peut pas dépasser le total né', function(value) {
      return value <= (this.parent.totalBorn || 0);
    }),
  deadCount: yup
    .number()
    .required('Le nombre de morts est obligatoire')
    .min(0, 'Le nombre ne peut pas être négatif')
    .integer('Le nombre doit être un entier')
    .test('sum', 'La somme des vivants et morts doit égaler le total né', function(value) {
      const total = (this.parent.aliveCount || 0) + value;
      return total === (this.parent.totalBorn || 0);
    }),
  weaningDate: yup
    .date()
    .nullable(),
  notes: yup
    .string()
    .max(500, 'Les notes ne peuvent pas dépasser 500 caractères'),
});

/**
 * Schéma de validation pour un événement
 */
export const eventSchema = yup.object().shape({
  rabbitId: yup
    .string()
    .required('Le lapin est obligatoire'),
  eventType: yup
    .string()
    .required('Le type d\'événement est obligatoire')
    .oneOf(['birth', 'death', 'sale', 'treatment', 'vaccination', 'weight', 'other'], 'Type d\'événement invalide'),
  eventDate: yup
    .date()
    .required('La date de l\'événement est obligatoire')
    .max(new Date(), 'La date ne peut pas être dans le futur'),
  description: yup
    .string()
    .max(500, 'La description ne peut pas dépasser 500 caractères'),
  value: yup
    .string()
    .max(100, 'La valeur ne peut pas dépasser 100 caractères'),
});

/**
 * Schéma de validation pour un objectif
 */
export const goalSchema = yup.object().shape({
  title: yup
    .string()
    .required('Le titre est obligatoire')
    .min(3, 'Le titre doit contenir au moins 3 caractères')
    .max(100, 'Le titre ne peut pas dépasser 100 caractères'),
  description: yup
    .string()
    .max(500, 'La description ne peut pas dépasser 500 caractères'),
  targetValue: yup
    .number()
    .required('La valeur cible est obligatoire')
    .min(1, 'La valeur cible doit être au moins 1')
    .integer('La valeur cible doit être un entier'),
  currentValue: yup
    .number()
    .required('La valeur actuelle est obligatoire')
    .min(0, 'La valeur actuelle ne peut pas être négative')
    .integer('La valeur actuelle doit être un entier'),
  goalType: yup
    .string()
    .required('Le type d\'objectif est obligatoire')
    .oneOf(['rabbit_count', 'reproduction', 'sales', 'other'], 'Type d\'objectif invalide'),
  deadline: yup
    .date()
    .required('La date limite est obligatoire')
    .min(new Date(), 'La date limite doit être dans le futur'),
  status: yup
    .string()
    .required('Le statut est obligatoire')
    .oneOf(['active', 'completed', 'cancelled'], 'Statut invalide'),
});

