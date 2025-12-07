/**
 * Service d'export des données
 * 
 * Ce service permet d'exporter les données de l'application :
 * - Export JSON (complet)
 * - Export CSV (optionnel, pour certaines tables)
 */

import { database } from '../../database';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import { format } from 'date-fns';

export interface ExportOptions {
  includeImages?: boolean;
  format?: 'json' | 'csv';
  tables?: string[];
}

/**
 * Exporte toutes les données en JSON
 */
export async function exportToJSON(options: ExportOptions = {}): Promise<string | null> {
  try {
    const { tables = ['rabbits', 'matings', 'litters', 'tasks', 'events', 'goals'] } = options;

    const exportData: Record<string, any[]> = {};

    // Récupérer les données de chaque table
    for (const tableName of tables) {
      const collection = database.collections.get(tableName);
      const records = await collection.query().fetch();
      
      exportData[tableName] = records.map((record: any) => {
        const data: any = {};
        Object.keys(record._raw).forEach(key => {
          if (key !== 'is_synced') {
            data[key] = record._raw[key];
          }
        });
        return data;
      });
    }

    // Ajouter les métadonnées
    const exportMetadata = {
      exportDate: new Date().toISOString(),
      version: '1.0',
      tables: tables,
      recordCounts: Object.keys(exportData).reduce((acc, key) => {
        acc[key] = exportData[key].length;
        return acc;
      }, {} as Record<string, number>),
    };

    const fullExport = {
      metadata: exportMetadata,
      data: exportData,
    };

    // Convertir en JSON
    const jsonString = JSON.stringify(fullExport, null, 2);

    // Sauvegarder dans un fichier temporaire
    const fileName = `bunnyhub-export-${format(new Date(), 'yyyy-MM-dd-HHmmss')}.json`;
    const filePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

    await RNFS.writeFile(filePath, jsonString, 'utf8');

    return filePath;
  } catch (error) {
    console.error('Erreur lors de l\'export JSON:', error);
    return null;
  }
}

/**
 * Exporte les données en CSV (pour certaines tables)
 */
export async function exportToCSV(
  tableName: string,
  options: ExportOptions = {}
): Promise<string | null> {
  try {
    const collection = database.collections.get(tableName);
    const records = await collection.query().fetch();

    if (records.length === 0) {
      return null;
    }

    // Récupérer les colonnes du premier enregistrement
    const columns = Object.keys(records[0]._raw).filter(key => key !== 'is_synced');

    // Créer l'en-tête CSV
    const header = columns.join(',');

    // Créer les lignes
    const rows = records.map((record: any) => {
      return columns.map(col => {
        const value = record._raw[col];
        // Échapper les valeurs contenant des virgules ou des guillemets
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value ?? '';
      }).join(',');
    });

    // Combiner header et rows
    const csvContent = [header, ...rows].join('\n');

    // Sauvegarder dans un fichier temporaire
    const fileName = `bunnyhub-${tableName}-${format(new Date(), 'yyyy-MM-dd-HHmmss')}.csv`;
    const filePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

    await RNFS.writeFile(filePath, csvContent, 'utf8');

    return filePath;
  } catch (error) {
    console.error('Erreur lors de l\'export CSV:', error);
    return null;
  }
}

/**
 * Partage un fichier exporté
 */
export async function shareExportFile(filePath: string, fileName: string): Promise<boolean> {
  try {
    const shareOptions = {
      title: 'Exporter les données BunnyHub',
      message: `Export: ${fileName}`,
      url: `file://${filePath}`,
      type: filePath.endsWith('.json') ? 'application/json' : 'text/csv',
    };

    await Share.open(shareOptions);
    return true;
  } catch (error: any) {
    // L'utilisateur a peut-être annulé le partage
    if (error.message !== 'User did not share') {
      console.error('Erreur lors du partage:', error);
    }
    return false;
  }
}

/**
 * Exporte et partage les données en JSON
 */
export async function exportAndShareJSON(options: ExportOptions = {}): Promise<boolean> {
  try {
    const filePath = await exportToJSON(options);
    if (!filePath) {
      return false;
    }

    const fileName = filePath.split('/').pop() || 'export.json';
    return await shareExportFile(filePath, fileName);
  } catch (error) {
    console.error('Erreur lors de l\'export et partage:', error);
    return false;
  }
}

/**
 * Exporte et partage une table en CSV
 */
export async function exportAndShareCSV(
  tableName: string,
  options: ExportOptions = {}
): Promise<boolean> {
  try {
    const filePath = await exportToCSV(tableName, options);
    if (!filePath) {
      return false;
    }

    const fileName = filePath.split('/').pop() || 'export.csv';
    return await shareExportFile(filePath, fileName);
  } catch (error) {
    console.error('Erreur lors de l\'export et partage CSV:', error);
    return false;
  }
}

