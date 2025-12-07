/**
 * Écran d'ajout/modification d'un objectif avec validation
 */

import React from 'react';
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
import { goalSchema } from '../validation';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { format, addMonths } from 'date-fns';

interface AddGoalScreenProps {
  navigation: any;
  route?: {
    params?: {
      goalId?: string;
    };
  };
}

const AddGoalScreen: React.FC<AddGoalScreenProps> = ({ navigation, route }) => {
  const goalId = route?.params?.goalId;
  const isEditMode = !!goalId;

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm({
    resolver: yupResolver(goalSchema),
    defaultValues: {
      title: '',
      description: '',
      targetValue: 1,
      currentValue: 0,
      goalType: 'rabbit_count' as 'rabbit_count' | 'reproduction' | 'sales' | 'other',
      deadline: addMonths(new Date(), 3), // 3 mois par défaut
      status: 'active' as 'active' | 'completed' | 'cancelled',
    },
  });

  const selectedType = watch('goalType');

  const onSubmit = async (data: any) => {
    try {
      const goalsCollection = database.collections.get('goals');

      await database.write(async () => {
        if (isEditMode && goalId) {
          // Mode édition
          const goal = await goalsCollection.find(goalId);
          await goal.update((g: any) => {
            g.title = data.title.trim();
            g.description = data.description?.trim() || null;
            g.targetValue = data.targetValue;
            g.currentValue = data.currentValue;
            g.goalType = data.goalType;
            g.deadline = data.deadline;
            g.status = data.status;
            g.isSynced = false;
            g.updatedAt = new Date();
          });
        } else {
          // Mode création
          await goalsCollection.create((goal: any) => {
            goal.title = data.title.trim();
            goal.description = data.description?.trim() || null;
            goal.targetValue = data.targetValue;
            goal.currentValue = 0; // Toujours commencer à 0
            goal.goalType = data.goalType;
            goal.deadline = data.deadline;
            goal.status = 'active';
            goal.isSynced = false;
          });
        }
      });

      Alert.alert(
        'Succès',
        isEditMode ? 'Objectif modifié avec succès!' : 'Objectif créé avec succès!',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      Alert.alert('Erreur', 'Impossible d\'enregistrer l\'objectif');
    }
  };

  const goalTypes = [
    { value: 'rabbit_count', label: 'Nombre de lapins', icon: 'rabbit' },
    { value: 'reproduction', label: 'Reproduction', icon: 'heart-multiple' },
    { value: 'sales', label: 'Ventes', icon: 'cash' },
    { value: 'other', label: 'Autre', icon: 'target' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Card>
          <Text style={styles.label}>Titre *</Text>
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, value } }) => (
              <>
                <TextInput
                  style={[styles.input, errors.title && styles.inputError]}
                  value={value}
                  onChangeText={onChange}
                  placeholder="Ex: Atteindre 50 lapins"
                  placeholderTextColor={colors.textSecondary}
                />
                {errors.title && (
                  <Text style={styles.errorText}>{errors.title.message}</Text>
                )}
              </>
            )}
          />

          <Text style={styles.label}>Description</Text>
          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, value } }) => (
              <>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={value || ''}
                  onChangeText={onChange}
                  placeholder="Description de l'objectif..."
                  placeholderTextColor={colors.textSecondary}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                />
                {errors.description && (
                  <Text style={styles.errorText}>{errors.description.message}</Text>
                )}
              </>
            )}
          />

          <Text style={styles.label}>Type d'objectif *</Text>
          <View style={styles.typeContainer}>
            {goalTypes.map((type) => (
              <Controller
                key={type.value}
                control={control}
                name="goalType"
                render={({ field: { onChange } }) => (
                  <TouchableOpacity
                    style={[
                      styles.typeButton,
                      selectedType === type.value && styles.typeButtonActive,
                    ]}
                    onPress={() => onChange(type.value)}
                  >
                    <Icon
                      name={type.icon}
                      size={20}
                      color={
                        selectedType === type.value
                          ? colors.surface
                          : colors.textPrimary
                      }
                    />
                    <Text
                      style={[
                        styles.typeText,
                        selectedType === type.value && styles.typeTextActive,
                      ]}
                    >
                      {type.label}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            ))}
          </View>
          {errors.goalType && (
            <Text style={styles.errorText}>{errors.goalType.message}</Text>
          )}

          <Text style={styles.label}>Valeur cible *</Text>
          <Controller
            control={control}
            name="targetValue"
            render={({ field: { onChange, value } }) => (
              <>
                <TextInput
                  style={[styles.input, errors.targetValue && styles.inputError]}
                  value={value?.toString() || ''}
                  onChangeText={(text) => onChange(parseInt(text) || 0)}
                  keyboardType="numeric"
                  placeholder="Ex: 50"
                  placeholderTextColor={colors.textSecondary}
                />
                {errors.targetValue && (
                  <Text style={styles.errorText}>
                    {errors.targetValue.message}
                  </Text>
                )}
              </>
            )}
          />

          {isEditMode && (
            <>
              <Text style={styles.label}>Valeur actuelle</Text>
              <Controller
                control={control}
                name="currentValue"
                render={({ field: { onChange, value } }) => (
                  <>
                    <TextInput
                      style={styles.input}
                      value={value?.toString() || '0'}
                      onChangeText={(text) => onChange(parseInt(text) || 0)}
                      keyboardType="numeric"
                      placeholder="0"
                      placeholderTextColor={colors.textSecondary}
                    />
                    {errors.currentValue && (
                      <Text style={styles.errorText}>
                        {errors.currentValue.message}
                      </Text>
                    )}
                  </>
                )}
              />
            </>
          )}

          <Text style={styles.label}>Date limite *</Text>
          <Controller
            control={control}
            name="deadline"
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
          {errors.deadline && (
            <Text style={styles.errorText}>{errors.deadline.message}</Text>
          )}
        </Card>

        <TouchableOpacity
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          <Icon name="check" size={24} color={colors.surface} />
          <Text style={styles.submitButtonText}>
            {isSubmitting
              ? 'Enregistrement...'
              : isEditMode
              ? 'Modifier'
              : 'Créer'}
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
    height: 80,
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.xs,
  },
  typeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.s,
  },
  typeButton: {
    flex: 1,
    minWidth: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.m,
    borderRadius: borderRadius.medium,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  typeButtonActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  typeText: {
    ...typography.caption,
    color: colors.textPrimary,
    marginLeft: spacing.xs,
  },
  typeTextActive: {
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

export default AddGoalScreen;

