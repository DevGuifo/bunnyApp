/**
 * Écran d'ajout/modification d'un lapin avec validation
 */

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
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { database } from '../database';
import { Card } from '../components/Card';
import { colors, spacing, typography, borderRadius } from '../theme';
import { rabbitSchema } from '../validation';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { format } from 'date-fns';

interface AddRabbitScreenProps {
  navigation: any;
  route?: {
    params?: {
      rabbitId?: string;
    };
  };
}

const AddRabbitScreen: React.FC<AddRabbitScreenProps> = ({ navigation, route }) => {
  const rabbitId = route?.params?.rabbitId;
  const isEditMode = !!rabbitId;

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm({
    resolver: yupResolver(rabbitSchema),
    defaultValues: {
      name: '',
      sex: 'female' as 'male' | 'female',
      breed: '',
      color: '',
      birthDate: new Date(),
      acquisitionDate: new Date(),
      status: 'active' as 'active' | 'sold' | 'dead' | 'retired',
      notes: '',
      motherId: null,
      fatherId: null,
    },
  });

  const selectedSex = watch('sex');

  const onSubmit = async (data: any) => {
    try {
      const rabbitsCollection = database.collections.get('rabbits');

      await database.write(async () => {
        if (isEditMode && rabbitId) {
          // Mode édition
          const rabbit = await rabbitsCollection.find(rabbitId);
          await rabbit.update((r: any) => {
            r.name = data.name.trim();
            r.sex = data.sex;
            r.breed = data.breed?.trim() || null;
            r.color = data.color?.trim() || null;
            r.birthDate = data.birthDate;
            r.acquisitionDate = data.acquisitionDate || new Date();
            r.status = data.status;
            r.notes = data.notes?.trim() || null;
            r.motherId = data.motherId || null;
            r.fatherId = data.fatherId || null;
            r.isSynced = false;
            r.updatedAt = new Date();
          });
        } else {
          // Mode création
          await rabbitsCollection.create((rabbit: any) => {
            rabbit.name = data.name.trim();
            rabbit.sex = data.sex;
            rabbit.breed = data.breed?.trim() || null;
            rabbit.color = data.color?.trim() || null;
            rabbit.birthDate = data.birthDate;
            rabbit.acquisitionDate = data.acquisitionDate || new Date();
            rabbit.status = 'active';
            rabbit.notes = data.notes?.trim() || null;
            rabbit.motherId = data.motherId || null;
            rabbit.fatherId = data.fatherId || null;
            rabbit.isSynced = false;
          });
        }
      });

      Alert.alert(
        'Succès',
        isEditMode ? 'Lapin modifié avec succès!' : 'Lapin ajouté avec succès!',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      Alert.alert('Erreur', 'Impossible d\'enregistrer le lapin');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Card>
          <Text style={styles.label}>Nom *</Text>
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, value } }) => (
              <>
                <TextInput
                  style={[styles.input, errors.name && styles.inputError]}
                  value={value}
                  onChangeText={onChange}
                  placeholder="Ex: Fluffy"
                  placeholderTextColor={colors.textSecondary}
                />
                {errors.name && (
                  <Text style={styles.errorText}>{errors.name.message}</Text>
                )}
              </>
            )}
          />

          <Text style={styles.label}>Sexe *</Text>
          <View style={styles.sexContainer}>
            <Controller
              control={control}
              name="sex"
              render={({ field: { onChange } }) => (
                <>
                  <TouchableOpacity
                    style={[
                      styles.sexButton,
                      selectedSex === 'female' && styles.sexButtonActive,
                    ]}
                    onPress={() => onChange('female')}
                  >
                    <Icon
                      name="gender-female"
                      size={24}
                      color={
                        selectedSex === 'female' ? colors.surface : colors.error
                      }
                    />
                    <Text
                      style={[
                        styles.sexText,
                        selectedSex === 'female' && styles.sexTextActive,
                      ]}
                    >
                      Femelle
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.sexButton,
                      selectedSex === 'male' && styles.sexButtonActive,
                    ]}
                    onPress={() => onChange('male')}
                  >
                    <Icon
                      name="gender-male"
                      size={24}
                      color={
                        selectedSex === 'male' ? colors.surface : colors.secondary
                      }
                    />
                    <Text
                      style={[
                        styles.sexText,
                        selectedSex === 'male' && styles.sexTextActive,
                      ]}
                    >
                      Mâle
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            />
          </View>
          {errors.sex && (
            <Text style={styles.errorText}>{errors.sex.message}</Text>
          )}

          <Text style={styles.label}>Race</Text>
          <Controller
            control={control}
            name="breed"
            render={({ field: { onChange, value } }) => (
              <>
                <TextInput
                  style={styles.input}
                  value={value || ''}
                  onChangeText={onChange}
                  placeholder="Ex: Néo-Zélandais"
                  placeholderTextColor={colors.textSecondary}
                />
                {errors.breed && (
                  <Text style={styles.errorText}>{errors.breed.message}</Text>
                )}
              </>
            )}
          />

          <Text style={styles.label}>Couleur</Text>
          <Controller
            control={control}
            name="color"
            render={({ field: { onChange, value } }) => (
              <>
                <TextInput
                  style={styles.input}
                  value={value || ''}
                  onChangeText={onChange}
                  placeholder="Ex: Blanc"
                  placeholderTextColor={colors.textSecondary}
                />
                {errors.color && (
                  <Text style={styles.errorText}>{errors.color.message}</Text>
                )}
              </>
            )}
          />

          <Text style={styles.label}>Date de naissance *</Text>
          <Controller
            control={control}
            name="birthDate"
            render={({ field: { value } }) => (
              <View style={styles.dateContainer}>
                <Text style={styles.dateText}>
                  {format(value, 'dd/MM/yyyy')}
                </Text>
                <Text style={styles.dateHint}>
                  (Sélection de date à implémenter)
                </Text>
              </View>
            )}
          />
          {errors.birthDate && (
            <Text style={styles.errorText}>{errors.birthDate.message}</Text>
          )}

          <Text style={styles.label}>Notes</Text>
          <Controller
            control={control}
            name="notes"
            render={({ field: { onChange, value } }) => (
              <>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={value || ''}
                  onChangeText={onChange}
                  placeholder="Informations supplémentaires..."
                  placeholderTextColor={colors.textSecondary}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
                {errors.notes && (
                  <Text style={styles.errorText}>{errors.notes.message}</Text>
                )}
              </>
            )}
          />
        </Card>

        <TouchableOpacity
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          <Icon name="check" size={24} color={colors.surface} />
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Enregistrement...' : isEditMode ? 'Modifier' : 'Enregistrer'}
          </Text>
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
  inputError: {
    borderColor: colors.error,
  },
  textArea: {
    height: 100,
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.xs,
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
  dateContainer: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.medium,
    padding: spacing.m,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dateText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  dateHint: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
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
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
    marginLeft: spacing.s,
  },
});

export default AddRabbitScreen;

