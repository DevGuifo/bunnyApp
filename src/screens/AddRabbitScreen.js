import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { database } from '../database';
import { Card } from '../components/Card';
import { colors, spacing, typography, borderRadius } from '../theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const AddRabbitScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    name: '',
    sex: 'female',
    breed: '',
    color: '',
    birthDate: new Date(),
    notes: '',
  });

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Erreur', 'Le nom est obligatoire');
      return;
    }

    try {
      const rabbitsCollection = database.collections.get('rabbits');
      await database.write(async () => {
        await rabbitsCollection.create(rabbit => {
          rabbit.name = formData.name.trim();
          rabbit.sex = formData.sex;
          rabbit.breed = formData.breed.trim() || 'Non spécifié';
          rabbit.color = formData.color.trim() || 'Non spécifié';
          rabbit.birthDate = formData.birthDate;
          rabbit.acquisitionDate = new Date();
          rabbit.status = 'active';
          rabbit.notes = formData.notes.trim();
          rabbit.isSynced = false;
        });
      });

      Alert.alert('Succès', 'Lapin ajouté avec succès!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error('Erreur lors de l\'ajout:', error);
      Alert.alert('Erreur', 'Impossible d\'ajouter le lapin');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Card>
          <Text style={styles.label}>Nom *</Text>
          <TextInput
            style={styles.input}
            value={formData.name}
            onChangeText={text => updateField('name', text)}
            placeholder="Ex: Fluffy"
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={styles.label}>Sexe *</Text>
          <View style={styles.sexContainer}>
            <TouchableOpacity
              style={[
                styles.sexButton,
                formData.sex === 'female' && styles.sexButtonActive,
              ]}
              onPress={() => updateField('sex', 'female')}
            >
              <Icon
                name="gender-female"
                size={24}
                color={
                  formData.sex === 'female' ? colors.surface : colors.error
                }
              />
              <Text
                style={[
                  styles.sexText,
                  formData.sex === 'female' && styles.sexTextActive,
                ]}
              >
                Femelle
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.sexButton,
                formData.sex === 'male' && styles.sexButtonActive,
              ]}
              onPress={() => updateField('sex', 'male')}
            >
              <Icon
                name="gender-male"
                size={24}
                color={
                  formData.sex === 'male' ? colors.surface : colors.secondary
                }
              />
              <Text
                style={[
                  styles.sexText,
                  formData.sex === 'male' && styles.sexTextActive,
                ]}
              >
                Mâle
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Race</Text>
          <TextInput
            style={styles.input}
            value={formData.breed}
            onChangeText={text => updateField('breed', text)}
            placeholder="Ex: Néo-Zélandais"
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={styles.label}>Couleur</Text>
          <TextInput
            style={styles.input}
            value={formData.color}
            onChangeText={text => updateField('color', text)}
            placeholder="Ex: Blanc"
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.notes}
            onChangeText={text => updateField('notes', text)}
            placeholder="Informations supplémentaires..."
            placeholderTextColor={colors.textSecondary}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </Card>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Icon name="check" size={24} color={colors.surface} />
          <Text style={styles.submitButtonText}>Enregistrer</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.m,
  },
  label: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.s,
    marginTop: spacing.m,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.medium,
    padding: spacing.m,
    fontSize: 16,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  textArea: {
    height: 100,
  },
  sexContainer: {
    flexDirection: 'row',
    gap: spacing.m,
  },
  sexButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.m,
    borderRadius: borderRadius.medium,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  sexButtonActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  sexText: {
    ...typography.body,
    color: colors.textPrimary,
    marginLeft: spacing.s,
  },
  sexTextActive: {
    color: colors.surface,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    padding: spacing.m,
    borderRadius: borderRadius.medium,
    marginTop: spacing.l,
    marginBottom: spacing.xl,
  },
  submitButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
    marginLeft: spacing.s,
  },
});

export default AddRabbitScreen;
