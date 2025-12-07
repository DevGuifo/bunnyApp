import { database } from '../database';

export const seedDatabase = async () => {
  try {
    const rabbitsCollection = database.collections.get('rabbits');
    const existingRabbits = await rabbitsCollection.query().fetchCount();

    // Ne seed que si la base est vide
    if (existingRabbits > 0) {
      console.log('Base de données déjà initialisée');
      return;
    }

    console.log('Initialisation de la base de données avec des données de démonstration...');

    await database.write(async () => {
      // Créer quelques lapins de démonstration
      const demoRabbits = [
        {
          name: 'Fluffy',
          sex: 'female',
          breed: 'Néo-Zélandais',
          color: 'Blanc',
          notes: 'Très calme et docile',
        },
        {
          name: 'Bugs',
          sex: 'male',
          breed: 'Géant des Flandres',
          color: 'Gris',
          notes: 'Excellent reproducteur',
        },
        {
          name: 'Cottontail',
          sex: 'female',
          breed: 'Californien',
          color: 'Blanc et noir',
          notes: 'Bonne mère',
        },
        {
          name: 'Thumper',
          sex: 'male',
          breed: 'Rex',
          color: 'Marron',
          notes: 'Pelage très doux',
        },
        {
          name: 'Snowball',
          sex: 'female',
          breed: 'Angora',
          color: 'Blanc',
          notes: 'Nécessite un toilettage régulier',
        },
      ];

      for (const rabbitData of demoRabbits) {
        await rabbitsCollection.create(rabbit => {
          rabbit.name = rabbitData.name;
          rabbit.sex = rabbitData.sex;
          rabbit.breed = rabbitData.breed;
          rabbit.color = rabbitData.color;
          rabbit.birthDate = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000);
          rabbit.acquisitionDate = new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000);
          rabbit.status = 'active';
          rabbit.notes = rabbitData.notes;
          rabbit.isSynced = false;
        });
      }

      // Créer quelques tâches de démonstration
      const tasksCollection = database.collections.get('tasks');
      const tasks = [
        {
          title: 'Nettoyage des cages',
          description: 'Nettoyer toutes les cages et remplacer la litière',
          taskType: 'cleaning',
          priority: 'high',
          dueDate: new Date(),
        },
        {
          title: 'Alimentation du matin',
          description: 'Distribuer la nourriture et vérifier l\'eau',
          taskType: 'feeding',
          priority: 'high',
          dueDate: new Date(),
        },
        {
          title: 'Contrôle sanitaire',
          description: 'Vérifier l\'état de santé de tous les lapins',
          taskType: 'other',
          priority: 'medium',
          dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        },
      ];

      for (const taskData of tasks) {
        await tasksCollection.create(task => {
          task.title = taskData.title;
          task.description = taskData.description;
          task.taskType = taskData.taskType;
          task.dueDate = taskData.dueDate;
          task.priority = taskData.priority;
          task.status = 'pending';
          task.recurrence = 'none';
          task.isSynced = false;
        });
      }
    });

    console.log('Base de données initialisée avec succès!');
  } catch (error) {
    console.error('Erreur lors de l\'initialisation de la base de données:', error);
  }
};
